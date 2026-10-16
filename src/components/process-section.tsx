const steps = [
	{
		step: '01',
		title: 'Inquiry',
		description:
			'You share your current website, the issue or project goals, and your approximate timeline.',
	},
	{
		step: '02',
		title: 'Assessment',
		description:
			'We inspect your live site, check responsiveness, and evaluate whether it is a repair, improvement, or full build.',
	},
	{
		step: '03',
		title: 'Clear Proposal',
		description:
			'You receive a plain-English scope: exact deliverables, fixed price, timeline, and revision limits. No guesswork.',
	},
	{
		step: '04',
		title: 'Delivery & Test',
		description:
			'Work is executed in a staging environment. We verify mobile responsiveness and speed before anything touches production.',
	},
	{
		step: '05',
		title: 'Handoff & Care',
		description:
			'You own 100% of the site and code. We provide simple documentation and ongoing support if you want it.',
	},
];

export function ProcessSection() {
	return (
		<section
			id="process"
			className="border-b border-border-subtle bg-canvas py-20 md:py-28"
		>
			<div className="container-studio">
				<div className="max-w-2xl">
					<span className="font-mono text-xs font-semibold tracking-wider uppercase text-clay">
						HOW WE WORK // FIVE-STEP DELIVERY
					</span>
					<h2 className="mt-3 font-serif text-3xl font-normal text-forest sm:text-4xl md:text-5xl">
						Straightforward process. No runaround.
					</h2>
					<p className="mt-4 text-base text-ink-muted">
						Agency engagements often fall apart from lack of clarity. Here is
						exactly what happens when you work with Wellmade.
					</p>
				</div>

				<div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-5">
					{steps.map(item => (
						<div
							key={item.step}
							className="relative flex flex-col justify-between border-t-2 border-forest pt-5"
						>
							<div>
								<span className="font-mono text-xs font-bold text-clay">
									{item.step}
								</span>
								<h3 className="mt-2 text-base font-bold text-forest">
									{item.title}
								</h3>
								<p className="mt-2 text-xs leading-relaxed text-ink-muted">
									{item.description}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
