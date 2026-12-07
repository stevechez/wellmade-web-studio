import Link from 'next/link';
import {
	ArrowUpRight,
	Smartphone,
	Gauge,
	LayoutGrid,
	FileText,
} from 'lucide-react';

const fixes = [
	{
		icon: Smartphone,
		title: 'Mobile Layout & Responsive Glitches',
		description:
			"Elements overlapping, text extending off-screen, or menus that don't open properly on phones.",
		turnaround: '24–48 hrs',
		range: '$79 – $149',
	},
	{
		icon: Gauge,
		title: 'Speed & Core Web Vitals Fixes',
		description:
			'Sluggish load times, massive uncompressed images, script bloat, or failing mobile speed audits.',
		turnaround: '1–3 days',
		range: '$149 – $299',
	},
	{
		icon: LayoutGrid,
		title: 'Header, Nav & Form Repairs',
		description:
			'Broken contact forms, lead emails not sending, broken dropdowns, or faulty checkout buttons.',
		turnaround: '24–48 hrs',
		range: '$99 – $199',
	},
	{
		icon: FileText,
		title: 'Content & Design Modernization',
		description:
			'Replacing outdated copy, updating photography, aligning inconsistent fonts, and adding fresh sections.',
		turnaround: '2–4 days',
		range: '$129 – $249',
	},
];

export function FixesSection() {
	return (
		<section
			id="fixes"
			className="border-b border-border-subtle bg-canvas-subtle/50 py-20 md:py-28"
		>
			<div className="container-studio">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-border-subtle">
					<div className="max-w-2xl">
						<span className="font-mono text-xs font-semibold tracking-wider uppercase text-clay">
							ENTRY SERVICE // NO REDESIGN REQUIRED
						</span>
						<h2 className="mt-3 font-serif text-3xl font-normal text-forest sm:text-4xl md:text-5xl">
							Website Fixes & Immediate Repairs
						</h2>
						<p className="mt-4 text-base text-ink-muted">
							You do not have to rebuild your entire website to fix what is
							broken. We handle small, clearly scoped repairs with fixed upfront
							pricing and zero upselling.
						</p>
					</div>
					<div className="font-mono text-xs text-forest bg-white border border-border-subtle px-4 py-3 rounded-lg shadow-sm">
						STATUS:{' '}
						<span className="text-clay font-bold">ACCEPTING QUICK FIXES</span>
					</div>
				</div>

				<div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{fixes.map(fix => (
						<div
							key={fix.title}
							className="flex flex-col justify-between rounded-xl border border-border-subtle bg-white p-6 shadow-sm transition-all hover:border-forest/30 hover:shadow-md"
						>
							<div>
								<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-subtle text-forest">
									<fix.icon className="h-5 w-5 text-forest" />
								</div>
								<h3 className="mt-4 text-base font-bold text-forest">
									{fix.title}
								</h3>
								<p className="mt-2 text-xs leading-relaxed text-ink-muted">
									{fix.description}
								</p>
							</div>

							<div className="mt-6 border-t border-border-subtle pt-4">
								<div className="flex items-center justify-between text-xs">
									<span className="font-mono text-ink-muted">Turnaround:</span>
									<span className="font-medium text-forest">
										{fix.turnaround}
									</span>
								</div>
								<div className="mt-1.5 flex items-center justify-between text-xs">
									<span className="font-mono text-ink-muted">
										Typical Scope:
									</span>
									<span className="font-mono font-bold text-clay">
										{fix.range}
									</span>
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="mt-12 rounded-xl border border-border-subtle bg-white p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
					<div>
						<h4 className="text-base font-bold text-forest">
							Have a specific bug or one small thing to change?
						</h4>
						<p className="mt-1 text-sm text-ink-muted">
							Send us your website URL and a quick screenshot or description. We
							will send back a clear scope and price within 4 hours.
						</p>
					</div>
					<Link
						href="/contact?intent=fix"
						className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-forest px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-forest-hover"
					>
						<span>Request a quick fix</span>
						<ArrowUpRight className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
					</Link>
				</div>
			</div>
		</section>
	);
}
