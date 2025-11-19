'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const inclusions = [
  'Full Stack Web Development (React, Next.js)',
  'Marketing & SEO Strategy',
  'Branding & Content Creation',
  'Professional Email Setup & Management',
  'Bank-Grade Security & Daily Backups',
  '🎁 Launch Bonus: 6 Months Premium Daily Support (24h turnaround) — FREE',
];

export default function TheOfferBlock() {
  return (
    <section className="relative py-24 bg-charcoal-950 overflow-hidden">
      {/* Background ambient glow - Golden Sunrise */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-clay-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - The Pitch */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="font-outfit font-bold text-4xl md:text-5xl text-stone-100 leading-tight">
                The Anti-Agency{' '}
                <span className="block mt-2">Subscription.</span>
              </h2>

              <p className="font-jakarta text-lg text-stone-400 leading-relaxed">
                Most agencies charge you for every phone call. We changed the rules. One yearly fee, one dedicated team, zero surprise invoices. We are building the future of digital partnership.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <p className="font-jakarta text-stone-300">
                Everything your business needs to thrive online, all included:
              </p>
              <ul className="space-y-2 font-jakarta text-stone-400">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-clay-500 flex-shrink-0 mt-0.5" />
                  <span>Web Development, Branding, Marketing & Content</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-clay-500 flex-shrink-0 mt-0.5" />
                  <span>One flat fee — No hourly rates, no hidden costs</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-clay-500 flex-shrink-0 mt-0.5" />
                  <span>6 Months Premium Support included for free</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - The Card */}
          <div className="flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="w-full max-w-md"
            >
              {/* THE ELECTRIC CARD - Elevated dark card with mint green accents */}
              <div className="relative rounded-2xl bg-charcoal-900 border border-amber-500/20 transition-all duration-300 p-8 shadow-xl shadow-black/50">
                {/* Subtle top gradient accent */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

                {/* Card Content */}
                <div className="space-y-6">
                  {/* Header */}
                  <div>
                    <h3 className="font-outfit font-semibold text-sm uppercase tracking-wider text-amber-400">
                      Annual Plan
                    </h3>
                  </div>

                  {/* Price - Mint Green Highlight */}
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-outfit font-bold text-5xl text-amber-400">
                        €3,600
                      </span>
                      <span className="font-jakarta text-lg text-stone-500">
                        /year
                      </span>
                    </div>
                    <p className="font-jakarta text-sm text-stone-500 mt-2">
                      Equivalent to just €300/mo. Less than the cost of a daily coffee.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-dashed border-amber-500/20" />

                  {/* Inclusions List */}
                  <div className="space-y-3">
                    {inclusions.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 font-jakarta"
                      >
                        <Check className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-500" />
                        <span className="text-stone-300">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button - Mint green gradient */}
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="w-full font-jakarta font-medium py-4 rounded-xl transition-all duration-200 bg-gradient-to-b from-amber-500 to-amber-400 text-white hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/25"
                  >
                    Become a Member
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
