import type { Metadata } from 'next';
import {
	Plus_Jakarta_Sans,
	Instrument_Serif,
	JetBrains_Mono,
} from 'next/font/google';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import './globals.css';

const sans = Plus_Jakarta_Sans({
	subsets: ['latin'],
	variable: '--font-sans',
	weight: ['400', '500', '600', '700'],
});

const serif = Instrument_Serif({
	subsets: ['latin'],
	variable: '--font-serif',
	weight: '400',
});

const mono = JetBrains_Mono({
	subsets: ['latin'],
	variable: '--font-mono',
});

export const metadata: Metadata = {
	title:
		'Wellmade Web Studio | Web Design, Development & Support for Small Businesses',
	description:
		'We help small businesses build, fix, and improve their websites. Straightforward service, transparent pricing, and dependable support.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${sans.variable} ${serif.variable} ${mono.variable}`}
		>
			<body className="min-h-screen bg-canvas text-ink antialiased selection:bg-forest selection:text-white">
				<a href="#main-content" className="skip-link">
					Skip to main content
				</a>
				<Header />
				<main id="main-content" tabIndex={-1}>
					{children}
				</main>
				<Footer />
			</body>
		</html>
	);
}
