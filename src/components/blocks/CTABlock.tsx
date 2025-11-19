'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCursorHover } from '@/hooks/useCursorHover';

export default function CTABlock() {
  const cursorHandlers = useCursorHover();

  return (
    <section className="relative py-24 bg-charcoal-900 border-y border-white/5 overflow-hidden">
      {/* Background Gradient Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-clay-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Headline */}
          <h2 className="font-outfit font-bold text-4xl md:text-5xl text-white leading-tight">
            Ready to simplify your business?
          </h2>

          {/* Subheadline */}
          <p className="font-jakarta text-lg md:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Join the businesses running on Imaginta. One yearly fee. Zero
            digital headaches.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* Primary Button */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/membership"
                className="block w-full sm:w-auto gradient-copper px-8 py-4 rounded-full font-jakarta font-semibold"
                {...cursorHandlers}
              >
                Start Your Membership
              </Link>
            </motion.div>

            {/* Secondary Link */}
            <a
              href="mailto:hello@imaginta.com"
              className="font-jakarta text-stone-400 hover:text-stone-200 underline underline-offset-4 transition-colors duration-200"
              {...cursorHandlers}
            >
              Have a question? Email us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
