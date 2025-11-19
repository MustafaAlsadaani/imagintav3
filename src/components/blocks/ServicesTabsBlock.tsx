'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MonitorSmartphone, Megaphone, Bot, Check, ArrowRight } from 'lucide-react';
import { useCursorHover } from '@/hooks/useCursorHover';

interface ServiceTab {
  id: string;
  icon: React.ElementType;
  label: string;
  headline: string;
  copy: string;
  includes: string[];
}

const serviceTabs: ServiceTab[] = [
  {
    id: 'web-ecommerce',
    icon: MonitorSmartphone,
    label: '1 Web & E-commerce',
    headline: 'Your 24/7 Digital Storefront',
    copy: "We build and maintain your high-performance website or online store, on any platform, so you&apos;re always open for business.",
    includes: [
      'Custom Shopify Stores',
      'WordPress Sites',
      'High-Speed Hosting',
      'Full Maintenance',
    ],
  },
  {
    id: 'brand-growth',
    icon: Megaphone,
    label: '2 Brand & Growth',
    headline: 'Find Your Next Customer',
    copy: 'A great website is useless if no one sees it. We design your brand and run targeted marketing campaigns to get you in front of the right audience.',
    includes: [
      'Logo & Brand Identity',
      'Local SEO',
      'Email Marketing',
      'Social Media Strategy',
    ],
  },
  {
    id: 'automation',
    icon: Bot,
    label: '3 Strategy & Automation',
    headline: 'Automate & Scale Your Business',
    copy: 'We analyze your entire business process, from invoicing to client onboarding, and build automated systems that save you time and money.',
    includes: [
      'Business Process Audits',
      'CRM Setup',
      'Automated Workflows',
      'Sales Funnel Strategy',
    ],
  },
];

export default function ServicesTabsBlock() {
  const [activeTab, setActiveTab] = useState<string>(serviceTabs[0].id);
  const buttonHoverHandlers = useCursorHover('button');

  const activeService = serviceTabs.find((tab) => tab.id === activeTab) || serviceTabs[0];
  const ActiveIcon = activeService.icon;

  return (
    <section className="py-24 px-6 lg:px-8 bg-charcoal-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              The Three Pillars
            </h2>
            <p className="font-body text-lg md:text-xl text-stone-400 max-w-3xl mx-auto">
              Three core services that power your digital transformation
            </p>
          </motion.div>
        </div>

        {/* Interactive Blueprint Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start"
        >
          {/* LEFT COLUMN - The Navigation */}
          <div className="space-y-6 lg:space-y-8">
            {serviceTabs.map((tab, index) => {
              const isActive = activeTab === tab.id;

              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="w-full text-left group relative"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  {...buttonHoverHandlers}
                >
                  {/* The Navigation Item */}
                  <div className="relative">
                    {/* Gold Line Indicator */}
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-clay-500"
                      initial={{ width: 0 }}
                      animate={{ width: isActive ? '3rem' : 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    />

                    {/* Text Content */}
                    <div className={`pl-16 transition-all duration-300 ${
                      isActive ? 'translate-x-2' : ''
                    }`}>
                      <h3
                        className={`font-display text-3xl md:text-4xl font-bold tracking-tight transition-all duration-300 ${
                          isActive
                            ? 'text-clay-400'
                            : 'text-stone-500 group-hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </h3>

                      {/* Subtle glow behind active text */}
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 blur-2xl bg-clay-500/10 -z-10"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4 }}
                        />
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT COLUMN - The Holographic Card */}
          <div className="lg:sticky lg:top-24">
            <div className="relative rounded-3xl overflow-hidden bg-charcoal-900/80 backdrop-blur-xl border border-clay-500/20 min-h-[600px] p-8 lg:p-12">
              {/* Watermark Icon Background */}
              <div className="absolute top-8 right-8 opacity-[0.05] pointer-events-none">
                <ActiveIcon className="w-64 h-64 text-clay-500" />
              </div>

              {/* Animated Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-full flex flex-col"
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-clay-500/10 border border-clay-500/20">
                      <ActiveIcon className="w-8 h-8 text-clay-400" />
                    </div>
                  </div>

                  {/* Header - Gold */}
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-clay-400 mb-4">
                    {activeService.headline}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-lg text-stone-300 leading-relaxed mb-8">
                    {activeService.copy}
                  </p>

                  {/* Feature List - Gold Checkmarks */}
                  <div className="mb-8 flex-grow">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-clay-400 mb-6">
                      What&apos;s Included
                    </h4>
                    <div className="space-y-4">
                      {activeService.includes.map((item, index) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.08 }}
                          className="flex items-center gap-3"
                        >
                          {/* Gold Check Icon */}
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-clay-500/15 border border-clay-500/30 flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 text-clay-400" />
                          </div>
                          {/* Item Text */}
                          <span className="font-body text-base text-stone-300">
                            {item}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Learn More Link with Arrow */}
                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 font-display font-semibold text-clay-400 hover:text-clay-300 transition-colors duration-200 group"
                    whileHover={{ x: 4 }}
                    {...buttonHoverHandlers}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </motion.a>
                </motion.div>
              </AnimatePresence>

              {/* Ambient Golden Glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-clay-500/5 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
