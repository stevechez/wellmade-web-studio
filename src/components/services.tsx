import { Layout, Wrench, Shield, TrendingUp } from 'lucide-react';

const capabilities = [
	{
		icon: Layout,
		title: 'Create',
		tagline: 'New Sites & Landing Pages',
		description:
			'Modern, custom websites designed around your business goals. Clean layout, persuasive copy structure, and mobile-first design.',
		idealFor: 'New ventures, service expansions, complete redesigns',
	},
	{
		icon: Wrench,
		title: 'Improve',
		tagline: 'Repairs & Updates',
		description:
			'Fix mobile glitches, update old content, resolve broken layouts, or speed up a sluggish site. No job is too small to tackle.',
		idealFor: 'Established sites with annoying technical issues',
	},
	{
		icon: Shield,
		title: 'Maintain',
		tagline: 'Ongoing Website Care',
		description:
			'A dedicated technical partner to keep your site updated, secure, and running smoothly every month without hiring full-time staff.',
		idealFor: "Owners who don't want to worry about tech maintenance",
	},
	{
		icon: TrendingUp,
		title: 'Grow',
		tagline: 'Speed & Visibility',
		description:
			'Practical on-page SEO, speed optimization, and usability improvements that help local customers find and contact you.',
		idealFor: 'Businesses looking to increase leads and conversion',
	},
];

export function Services() {
	return (
		<section
			id="services"
			className="border-b border-border-subtle bg-canvas py-20 md:py-28"
		>
			<div className="container-studio">
				<div className="max-w-2xl">
					<span className="font-mono text-xs font-semibold tracking-wider uppercase text-clay">
						OUR CAPABILITIES
					</span>
					<h2 className="mt-3 font-serif text-3xl font-normal text-forest sm:text-4xl md:text-5xl">
						Everything your website needs. In one place.
					</h2>
					<p className="mt-4 text-base text-ink-muted">
						Whether you need a quick 30-minute fix or a full digital flagship,
						you work directly with one dependable partner.
					</p>
				</div>

				<div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{capabilities.map(item => (
						<div
							key={item.title}
							className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm transition-all hover:border-forest/30 hover:shadow-md"
						>
							<div>
								<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-subtle text-forest">
									<item.icon className="h-5 w-5 text-forest" />
								</div>
								<h3 className="mt-5 text-lg font-bold text-forest">
									{item.title}
								</h3>
								<div className="text-xs font-medium text-clay mt-0.5">
									{item.tagline}
								</div>
								<p className="mt-3 text-sm leading-relaxed text-ink-muted">
									{item.description}
								</p>
							</div>

							<div className="mt-6 border-t border-border-subtle pt-4">
								<span className="font-mono text-[10px] tracking-wider uppercase text-ink-muted">
									BEST FOR
								</span>
								<p className="text-xs font-medium text-forest mt-0.5">
									{item.idealFor}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
