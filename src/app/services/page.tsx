import ServicesHeroBlock from '@/components/blocks/ServicesHeroBlock';
import ServicesDeepDiveBlock from '@/components/blocks/ServicesDeepDiveBlock';
import FAQBlock from '@/components/blocks/FAQBlock';
import CTABlock from '@/components/blocks/CTABlock';

export const metadata = {
  title: 'Services | Imaginta - Complete Digital Care for Your Business',
  description:
    'Discover what\'s included in your Imaginta membership. Web development, marketing, business support, email management, and security—all for one simple annual fee.',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-charcoal-950">
      <ServicesHeroBlock />
      <ServicesDeepDiveBlock />
      <FAQBlock />
      <CTABlock />
    </main>
  );
}
