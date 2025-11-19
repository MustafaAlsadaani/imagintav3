'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface InclusionCategory {
  title: string;
  items: string[];
}

const categories: InclusionCategory[] = [
  {
    title: 'Design & Development',
    items: [
      'Custom website design',
      'Mobile-first responsive layouts',
      'Unlimited design revisions',
      'Performance optimization',
      'Cross-browser compatibility',
      'Accessibility compliance',
    ],
  },
  {
    title: 'Growth & Marketing',
    items: [
      'Google Business Profile setup',
      'Local SEO optimization',
      'Content strategy planning',
      'Social media guidance',
      'Analytics & reporting',
      'Conversion optimization',
    ],
  },
  {
    title: 'Management & Security',
    items: [
      'Daily automated backups',
      'SSL certificate management',
      'Security monitoring',
      'Spam & malware protection',
      'Professional email setup',
      'Priority support access',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function InclusionsListBlock() {
  return (
    <section className="relative py-24 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="font-outfit font-bold text-4xl md:text-5xl text-stone-100">
            Everything Included
          </h2>
          <p className="font-jakarta text-lg text-stone-400 max-w-2xl mx-auto">
            No add-ons. No upsells. This is what you get with your membership.
          </p>
        </motion.div>

        {/* 3-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              variants={columnVariants}
              className="bg-charcoal-900/50 border border-white/10 rounded-2xl p-8 hover:border-clay-500/30 hover:bg-charcoal-900/70 transition-all duration-300"
            >
              {/* Category Title */}
              <h3 className="font-outfit font-bold text-2xl text-stone-100 mb-6 pb-4 border-b border-white/10">
                {category.title}
              </h3>

              {/* Items List */}
              <ul className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-start gap-3 font-jakarta text-stone-300"
                  >
                    <Check className="w-5 h-5 text-clay-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-jakarta text-stone-400 text-sm">
            Plus ongoing support, updates, and improvements—all included in your
            annual membership.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
