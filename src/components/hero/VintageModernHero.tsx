'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Film Grain Overlay Component
function FilmGrainOverlay() {
  return (
    <div
      className="absolute inset-0 z-20 pointer-events-none opacity-40 mix-blend-overlay"
      style={{
        backgroundImage: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(255, 255, 255, 0.03) 2px,
          rgba(255, 255, 255, 0.03) 4px
        )`,
      }}
    />
  );
}

// Eyebrow Label Component
function EyebrowLabel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="inline-block"
    >
      <div className="bg-[#2D2420] border border-[#FF9F43]/20 rounded-full px-4 py-2">
        <span className="text-[#FFB84D] font-mono text-xs uppercase tracking-[0.2em]">
          Est. 2025 — Brussels
        </span>
      </div>
    </motion.div>
  );
}

// Amber Glow Underline Component
function AmberGlowUnderline() {
  return (
    <motion.div
      className="absolute -bottom-4 left-0 right-0 h-2 bg-gradient-to-r from-[#FF9F43] to-[#FFB84D]"
      style={{
        filter: 'drop-shadow(0 0 20px rgba(255, 159, 67, 0.8))',
        transformOrigin: 'left',
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.2, delay: 1, ease: 'easeInOut' }}
    />
  );
}

// Hero Headline Component
function HeroHeadline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <h1 className="font-serif font-black text-7xl lg:text-8xl xl:text-9xl leading-[0.95] tracking-tight text-[#FFF8E7]">
        Your Digital
        <br />
        <span className="relative inline-block">
          Department
          <AmberGlowUnderline />
        </span>
        <br />
        <span className="text-[#FF9F43] italic">Reimagined</span>
      </h1>
    </motion.div>
  );
}

// Hero Subheadline Component
function HeroSubheadline() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="font-sans font-normal text-lg md:text-xl text-[#E8D5B7] leading-relaxed max-w-2xl"
      style={{ letterSpacing: '0.01em' }}
    >
      One subscription. Full creative studio. We blend the warmth of analog craftsmanship with cutting-edge digital precision.
    </motion.p>
  );
}

// CTA Button Component
function CTAButton() {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9 }}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 0 60px rgba(255, 159, 67, 0.8)'
      }}
      whileTap={{ scale: 0.98 }}
      className="bg-gradient-to-r from-[#FF9F43] to-[#FFB84D] text-[#1A1210] font-semibold px-8 py-4 rounded-full inline-flex items-center gap-3"
      style={{
        boxShadow: '0 0 40px rgba(255, 159, 67, 0.6)',
        willChange: 'transform',
      }}
    >
      <span>Become a Founding Member</span>
      <ArrowRight className="w-5 h-5" />
    </motion.button>
  );
}

// Retro Blob Component
function RetroBlob() {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#FF9F43]/40 via-[#D97341]/60 to-[#FF7E33]/30 blur-[80px]"
      style={{
        mixBlendMode: 'screen',
        willChange: 'transform',
      }}
      animate={{
        borderRadius: [
          '30% 70% 70% 30% / 30% 30% 70% 70%',
          '58% 42% 75% 25% / 76% 46% 54% 24%',
          '50% 50% 33% 67% / 55% 27% 73% 45%',
          '33% 67% 58% 42% / 63% 68% 32% 37%',
          '30% 70% 70% 30% / 30% 30% 70% 70%',
        ],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

// Distorted Glass Panel Component
function DistortedGlassPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -20, 0],
      }}
      transition={{
        opacity: { duration: 1.2, delay: 0.8 },
        x: { duration: 1.2, delay: 0.8 },
        y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="absolute top-20 right-0 w-80 h-96 bg-gradient-to-br from-[#FF9F43]/10 to-[#2D2420]/60 border border-[#FF9F43]/20 rounded-3xl"
      style={{
        backdropFilter: 'blur(40px) saturate(150%) contrast(125%)',
        WebkitBackdropFilter: 'blur(40px) saturate(150%) contrast(125%)',
        boxShadow: 'inset 0 1px 0 rgba(255, 248, 231, 0.1), 0 20px 60px rgba(0, 0, 0, 0.5)',
        transform: 'perspective(1000px) rotateY(-5deg) rotateX(2deg)',
        willChange: 'transform',
      }}
    />
  );
}

// Scroll Indicator Component
function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 10, 0] }}
      transition={{
        opacity: { delay: 1.5, duration: 0.6 },
        y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <div className="w-6 h-10 border-2 border-[#FF9F43]/30 rounded-full relative">
        <motion.div
          className="absolute w-1.5 h-1.5 bg-[#FF9F43] rounded-full top-2 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <span className="text-[#B8A89A] text-xs uppercase tracking-wider font-mono">
        Scroll to Explore
      </span>
    </motion.div>
  );
}

// Main Vintage Modern Hero Component
export default function VintageModernHero() {
  return (
    <section className="relative min-h-screen bg-[#1A1210] overflow-hidden px-8 lg:px-16 py-32">
      {/* Film Grain Overlay */}
      <FilmGrainOverlay />

      {/* Ambient Background Glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,159,67,0.25)_0%,rgba(217,115,65,0.15)_35%,transparent_70%)]"
        style={{ pointerEvents: 'none' }}
      />

      {/* Content Grid Layout */}
      <div className="relative z-10 max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-16 items-center min-h-[80vh]">

        {/* Left Column - Content */}
        <div className="lg:col-span-7 space-y-8">
          <EyebrowLabel />
          <HeroHeadline />
          <HeroSubheadline />
          <CTAButton />
        </div>

        {/* Right Column - 3D Visual */}
        <div className="lg:col-span-5 h-[600px] hidden lg:block relative">
          <RetroBlob />
          <DistortedGlassPanel />
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
}
