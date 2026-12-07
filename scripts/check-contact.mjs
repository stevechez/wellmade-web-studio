import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

let origin;
const calls = [];
const accepted = new Set();

const stub = createServer(async (request, response) => {
	if (request.method !== 'POST' || request.url !== '/emails') {
		response.writeHead(404).end();
		return;
	}
	const chunks = [];
	for await (const chunk of request) chunks.push(chunk);
	const message = JSON.parse(Buffer.concat(chunks).toString('utf8'));
	const key = request.headers['idempotency-key'];
	calls.push({ key, message });
	if (message.reply_to === 'provider-failure@example.test') {
		response.writeHead(500, { 'content-type': 'application/json' });
		response.end(JSON.stringify({ name: 'application_error', message: 'Stubbed provider failure' }));
		return;
	}
	accepted.add(key);
	response.writeHead(200, { 'content-type': 'application/json' });
	response.end(JSON.stringify({ id: 'stub-delivery' }));
});

const inquiry = {
	intent: 'project',
	name: 'Local Check',
	email: 'submitter@example.test',
	websiteUrl: 'https://example.test',
	projectType: 'New business website',
	budget: 'Under $1,500',
	fixCategory: '',
	details: 'A local check with <example> markup.',
	companyWebsite: '',
};

function submit(payload, { id = randomUUID(), headers = {}, ...options } = {}) {
	return fetch(`${origin}/api/contact`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'Idempotency-Key': id,
			Origin: origin,
			...headers,
		},
		body: typeof payload === 'string' || payload instanceof ReadableStream
			? payload
			: JSON.stringify(payload),
		...options,
	});
}

async function expectStatus(status, request) {
	const response = await request;
	assert.equal(response.status, status);
	assert.equal((await response.json()).success, status === 200);
	return response.headers;
}

let site;
try {
	stub.listen(0, '127.0.0.1');
	await once(stub, 'listening');
	site = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '0'], {
		env: {
			...process.env,
			RESEND_BASE_URL: `http://127.0.0.1:${stub.address().port}`,
			RESEND_API_KEY: 'local-stub-only',
			CONTACT_FROM_EMAIL: 'wellmade@example.test',
			CONTACT_EMAIL: 'inbox@example.test',
			NEXT_TELEMETRY_DISABLED: '1',
		},
		stdio: ['ignore', 'pipe', 'inherit'],
	});

	let startup = '';
	site.stdout.on('data', chunk => {
		if (origin) return;
		startup += chunk;
		origin = startup.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)\s/)?.[1];
	});

	let ready = false;
	for (let attempt = 0; attempt < 100 && site.exitCode === null; attempt++) {
		try {
			ready = Boolean(origin && (await fetch(origin)).ok);
			if (ready) break;
		} catch {
			// Wait for the local production server to bind.
		}
		await delay(100);
	}
	assert.ok(ready, 'The local production server did not start on its assigned loopback port');
	assert.equal((await fetch(`${origin}/contact`)).status, 200);

	await expectStatus(403, submit(inquiry, { headers: { Origin: 'https://other.example.test' } }));
	await expectStatus(403, submit(inquiry, { headers: { 'Sec-Fetch-Site': 'cross-site' } }));
	await expectStatus(415, submit(inquiry, { headers: { 'Content-Type': 'text/plain' } }));
	await expectStatus(400, submit('{'));
	await expectStatus(400, submit({ ...inquiry, email: 'invalid' }));
	await expectStatus(400, submit({ ...inquiry, websiteUrl: 'ftp://example.test' }));
	await expectStatus(400, submit({ ...inquiry, fixCategory: 'Slow website' }));
	await expectStatus(400, submit(inquiry, { id: 'invalid' }));
	await expectStatus(413, submit('x'.repeat(50_000)));
	const stream = new ReadableStream({
		start(controller) {
			controller.enqueue(new Uint8Array(25_000));
			controller.enqueue(new Uint8Array(25_000));
			controller.close();
		},
	});
	await expectStatus(413, submit(stream, { duplex: 'half' }));
	await expectStatus(200, submit({ ...inquiry, companyWebsite: 'filled' }));
	assert.equal(calls.length, 0);

	const id = randomUUID();
	await expectStatus(200, submit(inquiry, { id }));
	await expectStatus(200, submit(inquiry, { id }));
	assert.equal(calls[0].key, calls[1].key);
	assert.equal(accepted.size, 1);
	assert.equal(calls[0].message.reply_to, inquiry.email);
	assert.match(calls[0].message.html, /&lt;example&gt;/);
	await expectStatus(200, submit({ ...inquiry, details: 'Edited after the first request.' }, { id }));
	assert.notEqual(calls[0].key, calls[2].key);

	await expectStatus(200, submit({
		...inquiry,
		intent: 'fix',
		projectType: '',
		budget: '',
		fixCategory: 'Slow website',
		details: '界'.repeat(5000),
	}));
	assert.match(calls[3].message.subject, /Website fix request/);
	await expectStatus(502, submit({ ...inquiry, email: 'provider-failure@example.test' }));

	while (calls.length < 20) await expectStatus(200, submit(inquiry));
	const rateHeaders = await expectStatus(429, submit(inquiry));
	assert.match(rateHeaders.get('retry-after') ?? '', /^[1-9]\d*$/);
	assert.equal(calls.length, 20);
	console.log('Passed HTTP, inquiry validation, streaming limit, honeypot, stub delivery, retries, and rate limiting.');
} finally {
	site?.kill();
	stub.close();
	stub.closeAllConnections();
}
