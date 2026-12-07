import Link from 'next/link';
import {
	ArrowUpRight,
	CheckCircle2,
	Wrench,
	ShieldCheck,
} from 'lucide-react';

export function Hero() {
	return (
		<section className="relative border-b border-border-subtle bg-paper-grid pt-12 pb-20 md:pt-20 md:pb-28">
			<div className="container-studio">
				{/* Editorial Subheader Eyebrow */}
				<div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-canvas-subtle px-3.5 py-1 text-xs font-medium text-forest">
					<span className="h-1.5 w-1.5 rounded-full bg-clay" />
					<span>
						Web design, development & maintenance for independent businesses
					</span>
				</div>

				<div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
					{/* Left Column: Direct Value Proposition */}
					<div className="lg:col-span-7">
						<h1 className="font-serif text-5xl leading-[1.08] tracking-[-0.03em] text-forest sm:text-6xl md:text-7xl">
							A better website. <br />
							<span className="italic font-normal">Without the headache.</span>
						</h1>

						<p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
							Need a new website, a fresh look, or help fixing the one you have?
							Wellmade makes web design and development straightforward, with
							practical solutions built around your business.
						</p>

						{/* CTAs matching the business channels */}
						<div className="mt-10 flex flex-wrap items-center gap-4">
							<Link
								href="/contact?intent=project"
								className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-forest px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-hover"
							>
								<span>Tell us what you need</span>
								<ArrowUpRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
							</Link>

							<Link
								href="/contact?intent=fix"
								className="inline-flex items-center justify-center gap-2.5 rounded-md border border-border-strong bg-white px-6 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-canvas-subtle"
							>
								<Wrench className="h-4 w-4 text-clay" />
								<span>Fix an existing website</span>
							</Link>
						</div>

						{/* Trust & Differentiation Signals */}
						<div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-subtle pt-6 text-xs text-ink-muted">
							<div className="flex items-center gap-1.5">
								<CheckCircle2 className="h-4 w-4 text-forest" />
								<span className="font-medium">Small jobs welcome</span>
							</div>
							<div className="flex items-center gap-1.5">
								<CheckCircle2 className="h-4 w-4 text-forest" />
								<span className="font-medium">Clear, written scope</span>
							</div>
							<div className="flex items-center gap-1.5">
								<CheckCircle2 className="h-4 w-4 text-forest" />
								<span className="font-medium">Direct communication</span>
							</div>
						</div>
					</div>

					{/* Right Column: The "How We Help" Diagnostic Board */}
					<div className="lg:col-span-5">
						<div className="rounded-xl border border-border-strong bg-surface-card p-6 shadow-md">
							<div className="flex items-center justify-between border-b border-border-subtle pb-4">
								<div>
									<span className="font-mono text-[10px] tracking-wider uppercase text-ink-muted">
										SCOPE DISCOVERY
									</span>
									<h2 className="text-base font-semibold text-forest">
										Common Client Scenarios
									</h2>
								</div>
								<span className="rounded bg-canvas-subtle px-2 py-1 font-mono text-[11px] text-clay">
									Fast Turnaround
								</span>
							</div>

							<div className="mt-5 space-y-3">
								<div className="group rounded-lg border border-border-subtle p-3.5 transition-colors hover:border-forest/20 hover:bg-canvas-subtle/50">
									<div className="flex items-start justify-between">
										<div>
											<div className="text-xs font-semibold text-forest">
												&quot;Our site looks broken on mobile&quot;
											</div>
											<div className="text-[12px] text-ink-muted mt-0.5">
												Quick frontend repair & responsive cleanup
											</div>
										</div>
										<span className="font-mono text-xs font-medium text-forest">
											$79–$299
										</span>
									</div>
								</div>

								<div className="group rounded-lg border border-border-subtle p-3.5 transition-colors hover:border-forest/20 hover:bg-canvas-subtle/50">
									<div className="flex items-start justify-between">
										<div>
											<div className="text-xs font-semibold text-forest">
												&quot;We need a modern new website&quot;
											</div>
											<div className="text-[12px] text-ink-muted mt-0.5">
												Custom design, copy layout, fast hosting
											</div>
										</div>
										<span className="font-mono text-xs font-medium text-forest">
											$1.5k–$5k
										</span>
									</div>
								</div>

								<div className="group rounded-lg border border-border-subtle p-3.5 transition-colors hover:border-forest/20 hover:bg-canvas-subtle/50">
									<div className="flex items-start justify-between">
										<div>
											<div className="text-xs font-semibold text-forest">
												&quot;We need reliable ongoing support&quot;
											</div>
											<div className="text-[12px] text-ink-muted mt-0.5">
												Monthly maintenance, edits, and security
											</div>
										</div>
										<span className="font-mono text-xs font-medium text-forest">
											From $99/mo
										</span>
									</div>
								</div>
							</div>

							<div className="mt-5 rounded-lg bg-forest p-4 text-white">
								<div className="flex items-center gap-2 text-xs font-semibold">
									<ShieldCheck className="h-4 w-4 text-clay" />
									<span>The Wellmade Guarantee</span>
								</div>
								<p className="mt-1 text-[11px] leading-relaxed text-white/80">
									No surprise bills, no endless meetings, and no handing your
									project off to junior subcontractors.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
