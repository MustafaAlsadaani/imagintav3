'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'Do I have to pay extra for hosting?',
    answer:
      'No, hosting is completely included in your annual membership. We handle all server costs, domain management, SSL certificates, and technical infrastructure. You never see a separate hosting bill.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      'Yes, absolutely. While we offer an annual membership, you can cancel at any time. We believe in earning your business every single year, not locking you into a contract.',
  },
  {
    question: 'Do I own my domain name?',
    answer:
      "Yes, 100%. Your domain name is registered in your name and you retain full ownership. If you ever choose to leave, you take your domain with you—no questions asked. We simply manage it on your behalf during your membership.",
  },
  {
    question: 'How fast do you make changes?',
    answer:
      'Most changes and updates are completed within 24-48 hours during business days. For urgent requests, we prioritize accordingly. You can submit changes anytime through email or our member portal.',
  },
];

export default function FAQBlock() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 bg-charcoal-950">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <h2 className="font-outfit font-bold text-4xl md:text-5xl text-stone-100">
            Common Questions
          </h2>
          <p className="font-jakarta text-lg text-stone-400">
            Everything you need to know about the membership.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-1"
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-white/10 py-4 last:border-b-0"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between gap-4 text-left group"
              >
                <span className="font-outfit font-medium text-lg md:text-xl text-stone-200 group-hover:text-clay-400 transition-colors duration-200">
                  {faq.question}
                </span>

                {/* Icon */}
                <div className="flex-shrink-0">
                  <motion.div
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {openIndex === index ? (
                      <X className="w-6 h-6 text-clay-400" />
                    ) : (
                      <Plus className="w-6 h-6 text-stone-400 group-hover:text-clay-400 transition-colors duration-200" />
                    )}
                  </motion.div>
                </div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="font-jakarta text-stone-400 leading-relaxed mt-4 pr-8">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
