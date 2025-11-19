'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, Sparkles, TrendingUp } from 'lucide-react';
import { useCursorHover } from '@/hooks/useCursorHover';

interface PromoCard {
  icon: React.ElementType;
  title: string;
  description: string;
  highlight: string;
}

const promoCards: PromoCard[] = [
  {
    icon: Zap,
    title: 'Launch in Days, Not Months',
    description: 'Get your business online faster with our streamlined process and expert team.',
    highlight: '10x Faster',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'Bank-level encryption and compliance standards protect your business 24/7.',
    highlight: '100% Secure',
  },
  {
    icon: Sparkles,
    title: 'All-In-One Solution',
    description: 'Everything you need under one roof—from design to deployment and beyond.',
    highlight: 'No Hassle',
  },
  {
    icon: TrendingUp,
    title: 'Scale Without Limits',
    description: 'Built on infrastructure that grows with you, handling any traffic volume.',
    highlight: 'Unlimited',
  },
];

export default function PromoBlock() {
  const hoverHandlers = useCursorHover('button');

  return (
    <section className="py-16 lg:py-20 bg-charcoal-950 relative overflow-hidden">
      {/* Golden Ambient Light - Warm glow from center */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Central warm glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Subtle grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Badge - Golden */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-clay-500/10 border border-clay-500/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-clay-400" />
            <span className="font-body text-sm text-clay-400 font-semibold tracking-wide">
              Why Choose Imaginta
            </span>
          </div>
        </motion.div>

        {/* Promo Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {promoCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative h-full"
                {...hoverHandlers}
              >
                {/* Card Container - Outer wrapper for spinning border */}
                <motion.div
                  className="relative h-full rounded-2xl overflow-hidden"
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                >
                  {/* The Spinning Golden Beam (Lumen Border) */}
                  <div
                    className="absolute inset-[-100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                    style={{
                      background: 'conic-gradient(from 0deg at 50% 50%, transparent 0%, #F59E0B 10%, #FBBF24 20%, #F59E0B 30%, transparent 40%, transparent 100%)',
                      animation: 'spin 4s linear infinite',
                    }}
                  />

                  {/* Inner Content Container - Solid background with inset */}
                  <div className="absolute inset-[1px] rounded-[inherit] bg-charcoal-900 backdrop-blur-sm" />

                  {/* Content */}
                  <div className="relative z-10 p-6 lg:p-8 flex flex-col h-full">
                    {/* Icon Container - Amber */}
                    <div className="mb-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-clay-500/10 border border-clay-500/20 group-hover:bg-clay-500/20 group-hover:border-clay-500/40 transition-all duration-300">
                        <Icon className="w-6 h-6 text-clay-400 group-hover:text-clay-300 transition-colors duration-300" />
                      </div>
                    </div>

                    {/* Highlight Badge - Gold with subtle glow */}
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-clay-500/15 border border-clay-500/30 font-mono text-xs font-bold text-clay-400 uppercase tracking-wider">
                        {card.highlight}
                      </span>
                    </div>

                    {/* Title - Cinematic */}
                    <h3 className="font-display text-xl font-bold text-stone-100 mb-3 group-hover:text-clay-200 transition-colors duration-300 tracking-tight">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="font-body text-sm text-stone-400 leading-relaxed group-hover:text-stone-300 transition-colors duration-300">
                      {card.description}
                    </p>

                    {/* Bottom accent line - Golden */}
                    <div className="mt-auto pt-6">
                      <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-clay-500 via-clay-400 to-clay-500 rounded-full transition-all duration-500" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA - Golden Button */}
        <motion.div
          className="text-center mt-12 lg:mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="font-body text-sm text-stone-500 mb-6">
            Join hundreds of businesses already growing with Imaginta
          </p>

          <motion.button
            className="relative group overflow-hidden px-10 py-4 rounded-xl bg-clay-500 font-display font-black text-charcoal-950 uppercase tracking-wider"
            style={{
              boxShadow: '0 0 40px -10px rgba(245, 158, 11, 0.5)',
            }}
            whileHover={{
              scale: 1.05,
              y: -2,
              backgroundColor: 'rgb(251, 191, 36)', // clay-400
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            {...hoverHandlers}
          >
            <span className="relative z-10">Start Your Journey</span>

            {/* Warm shimmer effect */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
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

            {/* Outer golden glow */}
            <motion.div
              className="absolute -inset-0.5 bg-clay-500/40 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ zIndex: -1 }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
