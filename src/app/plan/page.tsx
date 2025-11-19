import PlanHeroBlock from '@/components/blocks/PlanHeroBlock';
import InclusionsListBlock from '@/components/blocks/InclusionsListBlock';
import TheOfferBlock from '@/components/blocks/TheOfferBlock';
import FAQBlock from '@/components/blocks/FAQBlock';
import CTABlock from '@/components/blocks/CTABlock';

export const metadata = {
  title: 'The Plan | Imaginta - Simple Pricing, Maximum Value',
  description:
    'One annual membership at €3,600. Everything your business needs to thrive online—web development, marketing, security, and support. No hidden fees. No hourly rates.',
};

export default function PlanPage() {
  return (
    <main className="min-h-screen bg-charcoal-950">
      <PlanHeroBlock />
      <InclusionsListBlock />
      <TheOfferBlock />
      <FAQBlock />
      <CTABlock />
    </main>
  );
}
