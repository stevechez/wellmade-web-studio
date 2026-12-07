import Link from 'next/link';

export function Footer() {
	return (
		<footer className="bg-canvas border-t border-border-subtle py-12">
			<div className="container-studio flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-ink-muted">
				<div>
					<span className="font-serif text-lg text-forest font-semibold">
						wellmade.
					</span>
					<p className="text-xs text-ink-muted mt-1">
						Web design, development, and support for independent businesses.
					</p>
				</div>
				<div className="flex items-center gap-6 text-xs">
					<Link href="/#services" className="hover:text-forest">
						Services
					</Link>
					<Link href="/#fixes" className="hover:text-forest">
						Website Fixes
					</Link>
					<Link href="/contact" className="hover:text-forest">
						Contact
					</Link>
				</div>
			</div>
		</footer>
	);
}
