import { createHash } from 'node:crypto';
import { Resend } from 'resend';
import { budgets, fixCategories, type InquiryIntent, projectTypes } from '@/lib/contact-options';

const MAX_REQUEST_BYTES = 48 * 1024;
const DELIVERY_LIMIT = 20;
const DELIVERY_WINDOW_MS = 60_000;
const SUBMISSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
let deliveryWindow = { startedAt: 0, attempts: 0 };

type Inquiry = {
	intent: InquiryIntent;
	name: string;
	email: string;
	websiteUrl: string;
	projectType: string;
	budget: string;
	fixCategory: string;
	details: string;
	companyWebsite: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isEmail(value: string) {
	return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isOptionalChoice<T extends readonly string[]>(
	value: string,
	choices: T,
) {
	return value === '' || choices.some(choice => choice === value);
}

function parseInquiry(value: unknown): Inquiry | null {
	if (!isRecord(value)) return null;

	const keys = [
		'intent',
		'name',
		'email',
		'websiteUrl',
		'projectType',
		'budget',
		'fixCategory',
		'details',
		'companyWebsite',
	] as const;
	if (Object.keys(value).some(key => !keys.includes(key as (typeof keys)[number])))
		return null;
	if (keys.some(key => typeof value[key] !== 'string')) return null;

	const inquiry = Object.fromEntries(
		keys.map(key => [key, (value[key] as string).trim()]),
	) as Inquiry;

	if (inquiry.intent !== 'project' && inquiry.intent !== 'fix') return null;
	if (!inquiry.name || inquiry.name.length > 120 || /[\r\n]/.test(inquiry.name))
		return null;
	if (!isEmail(inquiry.email)) return null;
	if (inquiry.websiteUrl) {
		if (inquiry.websiteUrl.length > 2048) return null;
		try {
			const website = new URL(inquiry.websiteUrl);
			if (website.protocol !== 'http:' && website.protocol !== 'https:')
				return null;
		} catch {
			return null;
		}
	}
	if (
		!isOptionalChoice(inquiry.projectType, projectTypes) ||
		!isOptionalChoice(inquiry.budget, budgets) ||
		!isOptionalChoice(inquiry.fixCategory, fixCategories) ||
		(inquiry.intent === 'fix' && (inquiry.projectType || inquiry.budget)) ||
		(inquiry.intent === 'project' && inquiry.fixCategory)
	)
		return null;
	if (inquiry.details.length < 10 || inquiry.details.length > 5000) return null;
	if (inquiry.companyWebsite.length > 200) return null;

	return inquiry;
}

function escapeHtml(value: string) {
	return value.replace(/[&<>"']/g, character => {
		const entities: Record<string, string> = {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&#39;',
		};
		return entities[character];
	});
}

function emailContent(inquiry: Inquiry) {
	const inquiryLabel =
		inquiry.intent === 'fix' ? 'Website fix request' : 'New project inquiry';
	const fields = [
		['Name', inquiry.name],
		['Email', inquiry.email],
		['Website', inquiry.websiteUrl || 'Not provided'],
		...(inquiry.intent === 'fix'
			? [['Issue category', inquiry.fixCategory || 'Not provided']]
			: [
					['Project type', inquiry.projectType || 'Not provided'],
					['Approximate budget', inquiry.budget || 'Not provided'],
				]),
	];
	const htmlFields = fields
		.map(
			([label, value]) =>
				`<tr><th align="left" style="padding:10px 16px 10px 0;color:#52605b;font-size:13px;font-weight:600;vertical-align:top">${escapeHtml(label)}</th><td style="padding:10px 0;color:#181f1d;font-size:14px">${escapeHtml(value)}</td></tr>`,
		)
		.join('');

	return {
		subject: `Wellmade ${inquiryLabel}`,
		text: [
			inquiryLabel,
			'',
			...fields.map(([label, value]) => `${label}: ${value}`),
			'',
			'Details:',
			inquiry.details,
		].join('\n'),
		html: `<div style="margin:0 auto;max-width:640px;padding:32px 24px;color:#181f1d;font-family:Arial,Helvetica,sans-serif"><p style="margin:0 0 8px;color:#c86d3b;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Wellmade Web Studio</p><h1 style="margin:0 0 24px;color:#142823;font-family:Georgia,serif;font-size:28px;font-weight:400">${escapeHtml(inquiryLabel)}</h1><table role="presentation" style="width:100%;border-collapse:collapse;border-top:1px solid #e5e7e4">${htmlFields}</table><h2 style="margin:28px 0 10px;color:#142823;font-size:15px">Project details</h2><p style="margin:0;white-space:pre-wrap;color:#181f1d;font-size:14px;line-height:1.7">${escapeHtml(inquiry.details)}</p></div>`,
	};
}

function problem(status: number, error: string, headers?: HeadersInit) {
	return Response.json({ success: false, error }, { status, headers });
}

async function readInquiryBody(request: Request) {
	const declaredLength = Number(request.headers.get('content-length') ?? 0);
	if (declaredLength > MAX_REQUEST_BYTES) return { tooLarge: true } as const;

	const reader = request.body?.getReader();
	if (!reader) return { value: null } as const;

	const decoder = new TextDecoder('utf-8', { fatal: true });
	let bytes = 0;
	let text = '';
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			bytes += value.byteLength;
			if (bytes > MAX_REQUEST_BYTES) {
				void reader.cancel().catch(() => {});
				return { tooLarge: true } as const;
			}
			text += decoder.decode(value, { stream: true });
		}
		const value: unknown = JSON.parse(text + decoder.decode());
		return { value } as const;
	} finally {
		reader.releaseLock();
	}
}

export async function POST(request: Request) {
	const origin = request.headers.get('origin');
	const fetchSite = request.headers.get('sec-fetch-site');
	const requestUrl = new URL(request.url);
	// Next.js normalizes loopback hosts to localhost in the route URL.
	const host = request.headers.get('host');
	const expectedOrigin = host ? `${requestUrl.protocol}//${host.toLowerCase()}` : requestUrl.origin;
	if (fetchSite === 'cross-site' || fetchSite === 'same-site' || (origin && origin !== expectedOrigin)) {
		return problem(403, 'Please submit the form from the Wellmade website.');
	}

	const mediaType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
	if (mediaType !== 'application/json') {
		return problem(415, 'Please submit the form again.');
	}

	let body: unknown;
	try {
		const result = await readInquiryBody(request);
		if ('tooLarge' in result) {
			return problem(413, 'Your message is too large. Please shorten it.');
		}
		body = result.value;
	} catch {
		return problem(400, 'The form submission was invalid. Please try again.');
	}

	if (isRecord(body) && typeof body.companyWebsite === 'string' && body.companyWebsite.trim()) {
		return Response.json({ success: true });
	}

	const inquiry = parseInquiry(body);
	const submissionId = request.headers.get('idempotency-key');
	if (!inquiry || !submissionId || !SUBMISSION_ID.test(submissionId)) {
		return problem(400, 'Please check your details and try again.');
	}

	const apiKey = process.env.RESEND_API_KEY?.trim();
	const recipient = process.env.CONTACT_EMAIL?.trim();
	const sender = process.env.CONTACT_FROM_EMAIL?.trim();
	if (!apiKey || !recipient || !isEmail(recipient) || !sender || !isEmail(sender)) {
		return problem(503, 'The contact form is temporarily unavailable. Please try again later.');
	}

	const now = Date.now();
	if (now - deliveryWindow.startedAt >= DELIVERY_WINDOW_MS) {
		deliveryWindow = { startedAt: now, attempts: 0 };
	}
	if (deliveryWindow.attempts >= DELIVERY_LIMIT) {
		const retryAfter = Math.ceil((deliveryWindow.startedAt + DELIVERY_WINDOW_MS - now) / 1000);
		return problem(429, 'Too many inquiries right now. Please try again shortly.', {
			'Retry-After': String(retryAfter),
		});
	}
	deliveryWindow.attempts += 1;

	// A retry of the same draft keeps its key. Editing the inquiry gives it a new key.
	const fingerprint = createHash('sha256').update(JSON.stringify(inquiry)).digest('hex');
	try {
		const resend = new Resend(apiKey);
		const { error } = await resend.emails.send(
			{
				from: `Wellmade Web Studio <${sender}>`,
				to: recipient,
				replyTo: inquiry.email,
				...emailContent(inquiry),
			},
			{ idempotencyKey: `wellmade-inquiry/${submissionId.toLowerCase()}/${fingerprint}` },
		);
		if (!error) return Response.json({ success: true });
	} catch {
		// The response below also covers transport failures.
	}

	console.error('Contact email delivery failed.');
	return problem(502, 'We could not send your inquiry. Please try again shortly.');
}
