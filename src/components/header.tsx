import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function Header() {
	return (
		<header className="sticky top-0 z-50 border-b border-border-subtle bg-canvas/90 backdrop-blur-md">
			<div className="container-studio flex h-20 items-center justify-between">
				{/* Brand */}
				<Link
					href="/"
					className="flex items-center gap-2"
				>
					<span className="font-serif text-2xl font-normal tracking-tight text-forest">
						wellmade<span className="text-clay">.</span>
					</span>
					<span className="hidden sm:inline-block border-l border-border-subtle pl-2.5 font-mono text-[10px] tracking-widest text-ink-muted uppercase">
						Web Studio
					</span>
				</Link>

				{/* Nav Anchors */}
				<nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-muted">
					<Link
						href="/#services"
						className="transition-colors hover:text-forest"
					>
						Services
					</Link>
					<Link
						href="/#fixes"
						className="flex items-center gap-1.5 transition-colors hover:text-forest"
					>
						<span>Website Fixes</span>
						<span className="rounded-full bg-clay/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-clay">
							From $79
						</span>
					</Link>
					<Link href="/#process" className="transition-colors hover:text-forest">
						How It Works
					</Link>
					<Link href="/#about" className="transition-colors hover:text-forest">
						About
					</Link>
				</nav>

				{/* Action Button */}
				<div className="flex items-center gap-4">
					<Link
						href="/contact?intent=project"
						className="group inline-flex items-center gap-2 rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-forest-hover shadow-sm"
					>
						<span>Start a project</span>
						<ArrowUpRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
					</Link>
				</div>
			</div>
		</header>
	);
}
