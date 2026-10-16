'use client';

import { FormEvent, Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';

type Intent = 'project' | 'fix';
type FormData = {
	name: string;
	email: string;
	websiteUrl: string;
	projectType: string;
	budget: string;
	fixCategory: string;
	details: string;
};

const initialData: FormData = {
	name: '',
	email: '',
	websiteUrl: '',
	projectType: '',
	budget: '',
	fixCategory: '',
	details: '',
};

const inputClass =
	'mt-2 w-full rounded-lg border border-border-subtle bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15';
const labelClass = 'block text-sm font-semibold text-forest';

function ContactForm() {
	const searchParams = useSearchParams();
	const urlIntent: Intent =
		searchParams.get('intent') === 'fix' ? 'fix' : 'project';
	const [selectedIntent, setSelectedIntent] = useState<Intent | null>(null);
	const intent = selectedIntent ?? urlIntent;
	const [data, setData] = useState<FormData>(initialData);
	const [status, setStatus] = useState<
		'idle' | 'sending' | 'success' | 'error'
	>('idle');
	const [error, setError] = useState('');

	function update<K extends keyof FormData>(key: K, value: FormData[K]) {
		setData(previous => ({ ...previous, [key]: value }));
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setStatus('sending');
		setError('');
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ intent, ...data }),
			});
			if (!response.ok)
				throw new Error('Your message could not be sent. Please try again.');
			setStatus('success');
		} catch (cause) {
			setError(
				cause instanceof Error
					? cause.message
					: 'Something went wrong. Please try again.',
			);
			setStatus('error');
		}
	}

	if (status === 'success') {
		return (
			<div
				className="rounded-2xl border border-border-subtle bg-white p-8 text-center shadow-sm sm:p-12"
				role="status"
			>
				<CheckCircle2
					className="mx-auto h-11 w-11 text-forest"
					aria-hidden="true"
				/>
				<h2 className="mt-4 font-serif text-3xl text-forest">
					Thanks for reaching out.
				</h2>
				<p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
					Your inquiry has been received. We&apos;ll review the details and get
					back to you as soon as we can.
				</p>
				<button
					type="button"
					onClick={() => {
						setData(initialData);
						setStatus('idle');
					}}
					className="mt-6 text-sm font-semibold text-clay underline underline-offset-4"
				>
					Send another inquiry
				</button>
			</div>
		);
	}

	return (
		<div className="rounded-2xl border border-border-subtle bg-white p-5 shadow-sm sm:p-8">
			<div
				className="mb-7 grid grid-cols-2 gap-2 rounded-xl bg-canvas-subtle p-1"
				role="group"
				aria-label="Inquiry type"
			>
				{(
					[
						['project', 'New project'],
						['fix', 'Website fix'],
					] as const
				).map(([value, label]) => (
					<button
						key={value}
						type="button"
						aria-pressed={intent === value}
						onClick={() => setSelectedIntent(value)}
						className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${intent === value ? 'bg-forest text-white shadow-sm' : 'text-ink-muted hover:text-forest'}`}
					>
						{label}
					</button>
				))}
			</div>
			<h2 className="font-serif text-2xl text-forest">
				{intent === 'fix'
					? 'Tell us what needs fixing'
					: 'Tell us about your project'}
			</h2>
			<p className="mt-2 text-sm leading-relaxed text-ink-muted">
				A few details are all we need to get started.
			</p>
			<form onSubmit={handleSubmit} className="mt-7 space-y-5">
				<div className="grid gap-5 sm:grid-cols-2">
					<div>
						<label htmlFor="contact-name" className={labelClass}>
							Your name *
						</label>
						<input
							id="contact-name"
							name="name"
							required
							autoComplete="name"
							maxLength={120}
							className={inputClass}
							value={data.name}
							onChange={e => update('name', e.target.value)}
							placeholder="Your name"
						/>
					</div>
					<div>
						<label htmlFor="contact-email" className={labelClass}>
							Email address *
						</label>
						<input
							id="contact-email"
							name="email"
							type="email"
							required
							autoComplete="email"
							maxLength={254}
							className={inputClass}
							value={data.email}
							onChange={e => update('email', e.target.value)}
							placeholder="you@company.com"
						/>
					</div>
				</div>
				<div>
					<label htmlFor="contact-url" className={labelClass}>
						Website URL{' '}
						<span className="font-normal text-ink-muted">
							(if you have one)
						</span>
					</label>
					<input
						id="contact-url"
						name="websiteUrl"
						type="url"
						className={inputClass}
						value={data.websiteUrl}
						onChange={e => update('websiteUrl', e.target.value)}
						placeholder="https://example.com"
					/>
				</div>
				{intent === 'project' ? (
					<div className="grid gap-5 sm:grid-cols-2">
						<div>
							<label htmlFor="project-type" className={labelClass}>
								What do you need?
							</label>
							<select
								id="project-type"
								className={inputClass}
								value={data.projectType}
								onChange={e => update('projectType', e.target.value)}
							>
								<option value="">Select a service</option>
								<option>New business website</option>
								<option>Website redesign</option>
								<option>Landing page</option>
								<option>Ongoing website support</option>
								<option>Not sure yet</option>
							</select>
						</div>
						<div>
							<label htmlFor="project-budget" className={labelClass}>
								Approximate budget{' '}
								<span className="font-normal text-ink-muted">(optional)</span>
							</label>
							<select
								id="project-budget"
								className={inputClass}
								value={data.budget}
								onChange={e => update('budget', e.target.value)}
							>
								<option value="">Not sure yet</option>
								<option>Under $1,500</option>
								<option>$1,500–$3,000</option>
								<option>$3,000–$5,000</option>
								<option>$5,000+</option>
								<option>Monthly support</option>
							</select>
						</div>
					</div>
				) : (
					<div>
						<label htmlFor="fix-category" className={labelClass}>
							What kind of issue?
						</label>
						<select
							id="fix-category"
							className={inputClass}
							value={data.fixCategory}
							onChange={e => update('fixCategory', e.target.value)}
						>
							<option value="">Select an issue</option>
							<option>Mobile layout or display</option>
							<option>Slow website</option>
							<option>Broken form, button, or navigation</option>
							<option>Content or design changes</option>
							<option>Something else</option>
						</select>
					</div>
				)}
				<div>
					<label htmlFor="contact-details" className={labelClass}>
						{intent === 'fix'
							? 'What is happening?'
							: 'What would you like to accomplish?'}{' '}
						*
					</label>
					<textarea
						id="contact-details"
						name="details"
						required
						minLength={10}
						maxLength={5000}
						rows={5}
						className={inputClass}
						value={data.details}
						onChange={e => update('details', e.target.value)}
						placeholder={
							intent === 'fix'
								? 'Describe the issue and when it happens…'
								: 'Tell us a little about your business and what you have in mind…'
						}
					/>
				</div>
				{status === 'error' && (
					<p role="alert" className="text-sm text-red-700">
						{error}
					</p>
				)}
				<button
					type="submit"
					disabled={status === 'sending'}
					className="flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-hover disabled:cursor-wait disabled:opacity-60"
				>
					{status === 'sending'
						? 'Sending…'
						: intent === 'fix'
							? 'Request a website fix'
							: 'Send project inquiry'}
					<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
				</button>
				<p className="text-center text-xs leading-relaxed text-ink-muted">
					No obligation. We&apos;ll review your request and discuss next steps
					before any work begins.
				</p>
			</form>
		</div>
	);
}

export default function ContactPage() {
	return (
		<main className="bg-paper-grid py-14 md:py-20">
			<div className="container-studio">
				<div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
					<div className="lg:col-span-5 lg:pt-8">
						<span className="font-mono text-xs font-semibold uppercase tracking-widest text-clay">
							LET&apos;S TALK
						</span>
						<h1 className="mt-4 font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
							A better website starts with a conversation.
						</h1>
						<p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted">
							Need a new website, a thoughtful redesign, or help with something
							that&apos;s broken? Tell us what you&apos;re working on.
							We&apos;ll help you find a practical way forward.
						</p>
						<div className="mt-9 rounded-xl border border-border-subtle bg-white p-6">
							<div className="flex items-start gap-3">
								<ShieldCheck
									className="mt-0.5 h-5 w-5 shrink-0 text-forest"
									aria-hidden="true"
								/>
								<div>
									<h2 className="text-sm font-semibold text-forest">
										Simple, clear next steps
									</h2>
									<ol className="mt-3 list-decimal space-y-2 pl-4 text-sm leading-relaxed text-ink-muted">
										<li>Tell us what you need.</li>
										<li>
											We&apos;ll review it and discuss scope, timing, and
											pricing.
										</li>
										<li>You decide whether to move forward.</li>
									</ol>
								</div>
							</div>
						</div>
					</div>
					<div className="lg:col-span-7">
						<Suspense
							fallback={
								<div className="rounded-2xl border border-border-subtle bg-white p-10 text-sm text-ink-muted">
									Loading contact form…
								</div>
							}
						>
							<ContactForm />
						</Suspense>
					</div>
				</div>
			</div>
		</main>
	);
}
