'use client';

import { motion } from 'framer-motion';
import { useCursorHover } from '@/hooks/useCursorHover';

export default function PromoSectionBlock() {
  const buttonHoverHandlers = useCursorHover('button');

  return (
    <section className="my-24 mx-4 md:mx-8">
      {/* The Golden Hour Card */}
      <div className="relative overflow-hidden rounded-3xl border border-clay-500/20 bg-charcoal-950">
        {/* Projector Light Glow - Animating from bottom center */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
          animate={{
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Content Container */}
        <div className="relative z-10 px-8 py-20 md:px-16 md:py-28 lg:py-32 flex flex-col items-center text-center">
          {/* Badge - "LIMITED AVAILABILITY" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="font-mono text-xs tracking-widest text-clay-400 uppercase">
              Limited Availability
            </span>
          </motion.div>

          {/* Headline - Mask Reveal Animation */}
          <div className="overflow-hidden mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-6xl md:text-8xl font-black tracking-tighter text-stone-100"
            >
              Secure Your 2025 Roadmap.
            </motion.h2>
          </div>

          {/* Subheadline - Mask Reveal */}
          <div className="overflow-hidden mb-12">
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-lg md:text-xl text-stone-400 max-w-xl mx-auto leading-relaxed"
            >
              We only onboard 3 new partners per month. Join the cohort.
            </motion.p>
          </div>

          {/* The Golden Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6, type: 'spring', stiffness: 200 }}
          >
            <motion.button
              className="relative px-12 py-5 md:px-16 md:py-6 rounded-xl bg-clay-500 text-charcoal-950 font-display text-lg md:text-xl font-black uppercase tracking-wider overflow-hidden"
              style={{
                boxShadow: '0 0 40px -10px rgba(245, 158, 11, 0.4)',
              }}
              whileHover={{
                scale: 1.05,
                backgroundColor: 'rgb(251, 191, 36)', // clay-400
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              {...buttonHoverHandlers}
            >
              <span className="relative z-10">Check Availability</span>

              {/* Shimmer effect on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 hover:opacity-100"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                  backgroundSize: '200% 100%',
                }}
                animate={{
                  backgroundPosition: ['200% 0', '-200% 0'],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
