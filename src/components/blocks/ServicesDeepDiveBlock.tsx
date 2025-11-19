'use client';

import { motion } from 'framer-motion';
import {
  MonitorSmartphone,
  Megaphone,
  TrendingUp,
  Mail,
  ShieldCheck,
  CheckCircle2,
  LucideIcon,
} from 'lucide-react';

interface ServiceFeature {
  icon: LucideIcon;
  title: string;
  description: string;
  deliverables: string[];
}

const services: ServiceFeature[] = [
  {
    icon: MonitorSmartphone,
    title: '1. Premium Web Development',
    description:
      'Your website is your digital storefront. We build beautiful, fast, and mobile-optimized sites that work flawlessly on every device. Hosting, updates, and technical maintenance are all included.',
    deliverables: [
      'Mobile-first responsive design',
      'Lightning-fast page loading',
      'SEO optimization built-in',
      'Hosting & domain management included',
      'Unlimited design updates',
    ],
  },
  {
    icon: Megaphone,
    title: '2. Digital Marketing Strategy',
    description:
      'Get found by local customers. We optimize your Google Business Profile, manage your local SEO, and create content strategies that attract and convert your ideal clients.',
    deliverables: [
      'Google Business Profile optimization',
      'Local SEO implementation',
      'Content strategy & planning',
      'Social media guidance',
      'Monthly performance insights',
    ],
  },
  {
    icon: TrendingUp,
    title: '3. Business Development Support',
    description:
      "We don't just build websites—we help your business grow. We recommend digital tools, automate repetitive tasks, and provide strategic guidance to help you save time and increase revenue.",
    deliverables: [
      'Digital tools & automation setup',
      'Process optimization consulting',
      'Growth strategy recommendations',
      'Integration with business systems',
      'Quarterly business reviews',
    ],
  },
  {
    icon: Mail,
    title: '4. Professional Email Management',
    description:
      'Stop using @gmail.com addresses. We set up professional branded email (@yourbusiness.com), configure spam protection, and ensure your messages always land in the inbox.',
    deliverables: [
      'Professional domain email setup',
      'Spam & security filters',
      'Email signature design',
      'Mobile sync configuration',
      'Ongoing email support',
    ],
  },
  {
    icon: ShieldCheck,
    title: '5. Data Security & Peace of Mind',
    description:
      'Sleep soundly knowing your business data is protected. We handle daily backups, SSL certificates, security monitoring, and GDPR compliance so you never have to worry.',
    deliverables: [
      'Daily automated backups',
      'SSL certificate management',
      'Security monitoring & updates',
      'GDPR compliance support',
      '99.9% uptime guarantee',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ServicesDeepDiveBlock() {
  return (
    <section className="relative py-24 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-16"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300"
              >
                <div
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Icon Side */}
                  <div
                    className={`flex justify-center ${
                      isEven ? '' : 'lg:col-start-2'
                    }`}
                  >
                    <div className="relative">
                      {/* Glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-b from-clay-400 to-clay-600 rounded-full blur-2xl opacity-30" />

                      {/* Icon container */}
                      <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full gradient-copper flex items-center justify-center shadow-lg shadow-clay-500/30">
                        <Icon className="w-24 h-24 md:w-28 md:h-28 text-white" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
                    <div className="space-y-6">
                      {/* Title */}
                      <h2 className="font-outfit font-bold text-3xl md:text-4xl text-stone-100 leading-tight">
                        {service.title}
                      </h2>

                      {/* Description */}
                      <p className="font-jakarta text-lg text-stone-400 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Deliverables Checklist */}
                      <div className="space-y-3 pt-2">
                        {service.deliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 font-jakarta text-stone-300"
                          >
                            <CheckCircle2 className="w-5 h-5 text-clay-400 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
