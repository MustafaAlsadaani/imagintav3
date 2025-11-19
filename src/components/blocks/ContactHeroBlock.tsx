'use client';

import { motion } from 'framer-motion';

export default function ContactHeroBlock() {
  return (
    <section className="relative min-h-[60vh] bg-charcoal-950 flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-clay-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.25, 0, 1] }}
          className="space-y-6"
        >
          {/* Headline */}
          <h1 className="font-outfit font-bold text-5xl md:text-6xl lg:text-7xl text-stone-100 leading-tight">
            We live where you live.
          </h1>

          {/* Subheadline */}
          <p className="font-jakarta text-xl md:text-2xl text-stone-400 max-w-3xl mx-auto leading-relaxed">
            From code commits on GitHub to trends on TikTok, we understand the entire digital landscape. Reach out on any platform, or email us directly.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
