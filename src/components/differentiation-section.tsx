import { Check } from 'lucide-react';

const differentiators = [
	{
		title: 'Small jobs welcome',
		desc: 'You can hire us for one $100 mobile repair without committing to an expensive multi-month redesign.',
	},
	{
		title: 'Clear, written scope',
		desc: 'Every project has documented deliverables, fixed pricing, and revision boundaries upfront. No surprise invoices.',
	},
	{
		title: 'Technical depth',
		desc: 'We are software engineers, not template pushers. If your site needs custom logic or API integrations, we handle it natively.',
	},
	{
		title: 'Platform flexibility',
		desc: 'We recommend what fits your business best—whether that is Next.js, WordPress, Shopify, or static HTML—not just our favorite tool.',
	},
	{
		title: 'Direct communication',
		desc: 'You collaborate directly with the person writing the code and building the design. No account managers playing telephone.',
	},
	{
		title: 'No unnecessary upselling',
		desc: 'If your current website only needs a tune-up or minor styling fixes, we will tell you that instead of pushing a $5k overhaul.',
	},
];

export function DifferentiationSection() {
	return (
		<section
			id="about"
			className="border-b border-border-subtle bg-canvas-subtle/40 py-20 md:py-28"
		>
			<div className="container-studio">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
					<div className="lg:col-span-5">
						<span className="font-mono text-xs font-semibold tracking-wider uppercase text-clay">
							THE WELLMADE STANDARD
						</span>
						<h2 className="mt-3 font-serif text-3xl font-normal text-forest sm:text-4xl md:text-5xl">
							Small jobs welcome. <br />
							<span className="italic font-normal">Bigger projects too.</span>
						</h2>
						<p className="mt-6 text-base leading-relaxed text-ink-muted">
							Most small business owners are trapped between two frustrating
							extremes: cheap freelancer marketplaces with erratic quality, or
							massive design agencies charging $15k minimums.
						</p>
						<p className="mt-4 text-base leading-relaxed text-ink-muted">
							Wellmade is built to be the dependable middle: an independent
							studio with professional technical standards and sensible
							commercial terms.
						</p>
					</div>

					<div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
						{differentiators.map(item => (
							<div
								key={item.title}
								className="rounded-lg border border-border-subtle bg-white p-5 shadow-sm"
							>
								<div className="flex items-center gap-2">
									<div className="flex h-5 w-5 items-center justify-center rounded-full bg-forest text-white">
										<Check className="h-3 w-3 stroke-[3]" />
									</div>
									<h3 className="text-sm font-bold text-forest">
										{item.title}
									</h3>
								</div>
								<p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
									{item.desc}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
