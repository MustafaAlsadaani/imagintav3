'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Cloud, Activity, FileCheck } from 'lucide-react';

interface SecurityBadge {
  icon: typeof Lock;
  label: string;
}

const securityBadges: SecurityBadge[] = [
  { icon: Lock, label: 'SSL Encryption' },
  { icon: Cloud, label: 'Daily Cloud Backups' },
  { icon: Activity, label: '99.9% Uptime' },
  { icon: FileCheck, label: 'GDPR Compliant' },
];

const pulseVariants = {
  initial: { scale: 1, opacity: 0.7 },
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export default function PeaceOfMindBlock() {
  return (
    <section className="relative py-24 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* SECTION 1: THE GUARANTEE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-clay-500/20 bg-clay-500/5 rounded-2xl p-8 md:p-12 text-center"
        >
          <div className="flex flex-col items-center space-y-4">
            {/* Icon */}
            <ShieldCheck className="w-16 h-16 text-clay-500" strokeWidth={1.5} />

            {/* Headline */}
            <h2 className="font-outfit font-bold text-3xl md:text-4xl text-stone-100">
              The 30-Day Happiness Guarantee
            </h2>

            {/* Copy */}
            <p className="font-jakarta text-lg text-stone-400 max-w-3xl leading-relaxed">
              If you don&apos;t feel your business is more organized and
              professional within the first month, we refund your subscription.
              No questions asked.
            </p>
          </div>
        </motion.div>

        {/* SECTION 2: THE SECURITY STACK */}
        <div className="space-y-8">
          {/* Headline */}
          <h3 className="font-outfit font-bold text-3xl md:text-4xl text-stone-100 text-center">
            Enterprise-Grade Protection Included
          </h3>

          {/* Security Badges */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {securityBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={index}
                  variants={pulseVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-charcoal-900/50 border border-white/10 hover:border-clay-500/30 hover:ring-1 hover:ring-white/20 transition-all duration-300 min-w-[140px]"
                >
                  <Icon className="w-10 h-10 text-stone-500 group-hover:text-clay-400 transition-colors duration-300" />
                  <span className="font-jakarta text-sm text-stone-500 group-hover:text-stone-100 transition-colors duration-300 text-center">
                    {badge.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: THE HUMAN ELEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-charcoal-800 p-8 md:p-10 rounded-2xl border-l-4 border-clay-500 max-w-4xl mx-auto"
        >
          <div className="space-y-6">
            {/* Quote */}
            <blockquote className="font-jakarta text-lg md:text-xl text-stone-300 leading-relaxed italic">
              &ldquo;I used to spend my weekends fixing my website. Since switching
              to Imaginta, I haven&apos;t touched a plugin in 6 months. I just run
              my shop.&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-clay-500/20 border border-clay-500/30 flex items-center justify-center">
                <span className="font-outfit font-semibold text-clay-400 text-sm">
                  ER
                </span>
              </div>

              {/* Author Info */}
              <div>
                <p className="font-outfit font-semibold text-stone-100">
                  Elena R.
                </p>
                <p className="font-jakarta text-sm text-stone-400">
                  Owner, Boutique Antwerp
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
