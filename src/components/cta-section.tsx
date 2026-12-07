import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

export function CtaSection() {
	return (
		<section className="bg-forest py-20 text-white [--focus-ring:white] md:py-24">
			<div className="container-studio">
				<div className="mx-auto max-w-3xl text-center">
					<span className="font-mono text-xs tracking-wider uppercase text-clay-light">
						GET STARTED TODAY
					</span>
					<h2 className="mt-4 font-serif text-3xl font-normal sm:text-4xl md:text-5xl">
						Have a website problem or a project in mind?
					</h2>
					<p className="mt-4 text-base leading-relaxed text-white/80">
						Tell us about your website. We will review your request, provide a
						clear written estimate, and tell you honestly what makes sense.
					</p>

					<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
						<Link
							href="/contact?intent=project"
							className="group inline-flex items-center gap-2 rounded-md bg-clay px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-clay/90"
						>
							<span>Initiate a project</span>
							<ArrowUpRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
						</Link>
						<Link
							href="/contact?intent=fix"
							className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
						>
							<Mail className="h-4 w-4 text-white/70" />
							<span>Request a quick fix</span>
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
