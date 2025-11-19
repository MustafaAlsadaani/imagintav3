'use client';

import { motion } from 'framer-motion';
import { Monitor, Megaphone, Palette, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { useCursorHover } from '@/hooks/useCursorHover';

// Service data
const services = [
  { name: 'Web Dev', icon: Monitor, color: 'violet' },
  { name: 'Marketing', icon: Megaphone, color: 'purple' },
  { name: 'Design', icon: Palette, color: 'fuchsia' },
  { name: 'Security', icon: Shield, color: 'indigo' },
  { name: 'Creative', icon: Sparkles, color: 'violet' },
];

// Floating Background Shapes Component - Bioluminescent Orbs
function FloatingShapes() {
  const shapes = [
    { id: 1, size: 300, top: '10%', left: '10%', duration: 20, opacity: 0.2 },
    { id: 2, size: 200, top: '60%', left: '80%', duration: 25, opacity: 0.25 },
    { id: 3, size: 150, top: '70%', left: '15%', duration: 30, opacity: 0.15 },
    { id: 4, size: 250, top: '20%', left: '75%', duration: 22, opacity: 0.2 },
    { id: 5, size: 180, top: '85%', left: '50%', duration: 28, opacity: 0.18 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-gradient-to-br from-clay-400 to-clay-500 blur-3xl"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            opacity: shape.opacity,
            mixBlendMode: 'screen', // Underwater light effect
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Service Pill Component
function ServicePill({ service, index }: { service: typeof services[0]; index: number }) {
  const Icon = service.icon;
  const hoverHandlers = useCursorHover('hover');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
      whileHover={{
        y: -8,
        scale: 1.05,
      }}
      className="group"
      {...hoverHandlers}
    >
      <div className="relative backdrop-blur-sm rounded-full px-5 py-3 flex items-center gap-3 transition-all duration-300" style={{
        background: 'rgba(45, 30, 15, 0.4)',
        border: '1px solid rgba(180, 130, 70, 0.2)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(180, 130, 70, 0.4)';
        e.currentTarget.style.background = 'rgba(45, 30, 15, 0.6)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(180, 130, 70, 0.2)';
        e.currentTarget.style.background = 'rgba(45, 30, 15, 0.4)';
      }}>
        <motion.div
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{
            background: 'rgba(180, 130, 70, 0.15)',
          }}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-4 h-4" style={{ color: '#D4A574' }} />
        </motion.div>
        <span className="font-mono text-sm transition-colors" style={{
          color: '#D4C4B0',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#F5E6D3'; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#D4C4B0'; }}>
          {service.name}
        </span>
      </div>
    </motion.div>
  );
}

// CTA Button Component
function CTAButton({
  primary = false,
  children,
  icon = false
}: {
  primary?: boolean;
  children: React.ReactNode;
  icon?: boolean;
}) {
  const buttonHandlers = useCursorHover('button');

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative px-8 py-4 rounded-full font-medium text-base flex items-center gap-3 transition-all duration-300
        ${primary
          ? 'bg-clay-500 text-white hover:bg-clay-400 shadow-lg shadow-clay-500/25 hover:shadow-xl hover:shadow-clay-400/40'
          : 'bg-charcoal-900/50 backdrop-blur-sm border border-white/10 text-white/90 hover:border-clay-500/30 hover:bg-charcoal-900/80'
        }
      `}
      {...buttonHandlers}
    >
      {children}
      {icon && (
        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      )}
    </motion.button>
  );
}

// Main Hero Block Component
export default function HeroBlock() {
  return (
    <section className="relative min-h-screen bg-charcoal-950 flex flex-col items-center justify-center px-6 md:px-8 py-20 overflow-hidden">
      {/* Animated Background Shapes */}
      <FloatingShapes />

      {/* Vintage Color Overlay - Warm Sepia Tones */}
      <div 
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: `
            radial-gradient(ellipse at 30% 50%, rgba(139, 90, 43, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 50%, rgba(180, 130, 70, 0.12) 0%, transparent 50%),
            linear-gradient(180deg, rgba(45, 30, 15, 0.05) 0%, transparent 50%, rgba(60, 40, 20, 0.08) 100%)
          `,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Subtle gradient overlay - Muted Golden Warmth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,130,70,0.08)_0%,transparent_60%)] pointer-events-none z-[1]" />
      
      {/* Vintage Film Grain Effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-[2] opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm" style={{
            background: 'rgba(180, 130, 70, 0.15)',
            border: '1px solid rgba(180, 130, 70, 0.3)',
          }}>
            <span className="text-lg">🚀</span>
            <span className="text-sm font-mono font-semibold" style={{ color: '#D4A574' }}>NOW ACCEPTING FOUNDING MEMBERS</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-6"
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-tight" style={{
            color: '#F5E6D3', // Warm vintage cream
            textShadow: '0 2px 20px rgba(139, 90, 43, 0.3)',
          }}>
            Your Digital Department.
            <br />
            <span className="bg-gradient-to-r from-[#D4A574] via-[#C9A068] to-[#B8905A] bg-clip-text text-transparent" style={{
              filter: 'sepia(20%) saturate(80%)',
            }}>
              Online Today.
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-body text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{
              color: '#D4C4B0', // Warm muted beige
            }}
          >
            Imaginta is officially open. We are accepting a limited number of businesses for our inaugural <span className="font-semibold" style={{ color: '#F5E6D3' }}>€3,600/year &apos;All-In&apos; plan</span>—grow with us and get personalized attention from day one.
          </motion.p>
        </motion.div>

        {/* Service Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-3 md:gap-4 max-w-3xl mx-auto"
        >
          {services.map((service, index) => (
            <ServicePill key={service.name} service={service} index={index} />
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
        >
          <CTAButton primary icon>
            Get Started
          </CTAButton>
          <CTAButton>
            See How It Works
          </CTAButton>
        </motion.div>

        {/* Trust Signal / Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="pt-8"
        >
          <p className="text-sm font-body max-w-md mx-auto" style={{ color: '#A09080' }}>
            Building our founding cohort. Join ambitious businesses who are growing with Imaginta from day one.
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.8, duration: 0.6 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 rounded-full relative" style={{
            border: '2px solid rgba(180, 130, 70, 0.3)',
          }}>
            <motion.div
              className="absolute w-1.5 h-1.5 rounded-full top-2 left-1/2 -translate-x-1/2"
              style={{ backgroundColor: '#D4A574' }}
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <span className="text-xs font-mono" style={{ color: '#8B7A6B' }}>scroll</span>
        </div>
      </motion.div>
    </section>
  );
}
