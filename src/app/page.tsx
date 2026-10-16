import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { FixesSection } from '@/components/fixes-section';
import { ProcessSection } from '@/components/process-section';
import { DifferentiationSection } from '@/components/differentiation-section';
import { CtaSection } from '@/components/cta-section';

export default function HomePage() {
	return (
		<>
			<Hero />
			<Services />
			<FixesSection />
			<ProcessSection />
			<DifferentiationSection />
			<CtaSection />
		</>
	);
}
