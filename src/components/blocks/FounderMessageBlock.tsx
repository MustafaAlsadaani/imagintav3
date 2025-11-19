'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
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

export default function FounderMessageBlock() {
  return (
    <section className="relative py-24 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* LEFT COLUMN: The Image */}
            <motion.div
              variants={itemVariants}
              className="relative h-[400px] lg:h-auto overflow-hidden"
            >
              <div className="relative w-full h-full group">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&q=80"
                  alt="Founder of Imaginta"
                  fill
                  className="object-cover grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>

            {/* RIGHT COLUMN: The Message */}
            <motion.div
              variants={itemVariants}
              className="p-8 md:p-12 lg:p-16 flex flex-col justify-center space-y-6"
            >
              {/* Pre-header */}
              <motion.p
                variants={itemVariants}
                className="font-mono text-sm uppercase tracking-wider text-clay-500"
              >
                A NOTE FROM OUR FOUNDER
              </motion.p>

              {/* Headline */}
              <motion.h2
                variants={itemVariants}
                className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-stone-100 leading-tight"
              >
                We&apos;re Partners, Not Just Providers.
              </motion.h2>

              {/* Body Copy */}
              <motion.p
                variants={itemVariants}
                className="font-body text-lg md:text-xl text-stone-400 leading-relaxed"
              >
                Most agencies charge you for every phone call. We changed the rules. One yearly fee, one dedicated team, zero surprise invoices. We are building the future of digital partnership—where your success is our only metric.
              </motion.p>

              {/* Signature */}
              <motion.div
                variants={itemVariants}
                className="pt-4 border-t border-charcoal-700"
              >
                <p className="font-display italic text-stone-300 text-lg">
                  — [Your Name], Founder of Imaginta
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

