'use client';

import { motion } from 'framer-motion';
import {
  Code,
  BarChart3,
  Workflow,
  Mail,
  ShieldCheck,
  Palette,
  LucideIcon,
} from 'lucide-react';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}

const services: Service[] = [
  {
    icon: Code,
    title: 'Web Development',
    description:
      'Custom websites and e-commerce platforms built with modern tech. Fast, scalable, and conversion-optimized.',
    tags: ['REACT', 'NEXT.JS', 'SHOPIFY'],
  },
  {
    icon: BarChart3,
    title: 'Digital Marketing',
    description:
      'Data-driven campaigns that get results. SEO optimization, paid ads, and content strategy that converts.',
    tags: ['SEO', 'ADS', 'CONTENT'],
  },
  {
    icon: Workflow,
    title: 'Business Automation',
    description:
      'Streamline operations with intelligent workflows. Save time and eliminate manual tasks with AI-powered systems.',
    tags: ['CRM', 'AI', 'ZAPIER'],
  },
  {
    icon: Mail,
    title: 'Email Management',
    description:
      'Professional email infrastructure with custom domains. Secure, reliable, and enterprise-grade deliverability.',
    tags: ['DOMAINS', 'SECURITY', 'G-SUITE'],
  },
  {
    icon: ShieldCheck,
    title: 'Cyber Security',
    description:
      'Bank-level protection for your digital assets. SSL certificates, automated backups, and firewall monitoring.',
    tags: ['SSL', 'BACKUPS', 'FIREWALL'],
  },
  {
    icon: Palette,
    title: 'Visual Identity',
    description:
      'Stand out with professional branding. Logo design, UI/UX optimization, and complete brand guidelines.',
    tags: ['LOGO', 'UI/UX', 'BRANDING'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, rotateX: -15, y: 20 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ServicesGridBlock() {
  return (
    <section className="relative py-24 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-stone-100"
          >
            The Active Modules
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-body text-lg md:text-xl text-stone-400 max-w-3xl mx-auto"
          >
            Six engineered systems working together to power your digital presence
          </motion.p>
        </div>

        {/* Services Grid - 3x2 Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="group relative bg-charcoal-900 border border-charcoal-700 rounded-xl p-6 overflow-hidden hover:border-clay-500 hover:shadow-[inset_0_0_20px_rgba(245,158,11,0.1)] transition-all duration-300"
              >
                {/* Top Row: Icon + Status Light */}
                <div className="flex items-start justify-between mb-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <Icon className="w-10 h-10 text-stone-400 group-hover:text-clay-500 transition-colors duration-300" strokeWidth={1.5} />
                  </div>

                  {/* Status Light */}
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-charcoal-800 group-hover:bg-emerald-500 transition-all duration-300 shadow-[0_0_8px_rgba(16,185,129,0)] group-hover:shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  </div>
                </div>

                {/* Middle: Title + Description */}
                <div className="mb-6 space-y-3">
                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-sm text-stone-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom: Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="font-mono text-[10px] uppercase tracking-wider text-clay-500/60"
                    >
                      {tag}
                      {tagIndex < service.tags.length - 1 && ' •'}
                    </span>
                  ))}
                </div>

                {/* Subtle corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-clay-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
