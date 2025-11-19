import ContactHeroBlock from '@/components/blocks/ContactHeroBlock';
import ContactFormBlock from '@/components/blocks/ContactFormBlock';
import FAQBlock from '@/components/blocks/FAQBlock';

export const metadata = {
  title: 'Contact | Imaginta - Let\'s Start the Conversation',
  description:
    'Ready to transform your business? Get in touch with Imaginta. Email us at hello@imaginta.com or fill out our contact form. We reply within 24 hours.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-charcoal-950">
      <ContactHeroBlock />
      <ContactFormBlock />
      <FAQBlock />
    </main>
  );
}
