'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Map, Code2, Rocket, LucideIcon } from 'lucide-react';

interface Step {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: '01',
    icon: Map,
    title: 'Discovery & Strategy',
    description: 'We align on your goals and blueprint the path to growth.',
  },
  {
    number: '02',
    icon: Code2,
    title: 'Development & Build',
    description: 'We engineer your platform using modern, scalable tech.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Launch & Scale',
    description: 'We go live, handle the security, and drive the traffic.',
  },
];

export default function OnboardingRoadmapBlock() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress through the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Transform scroll progress to line height percentage
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="relative py-24 bg-charcoal-950" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-4"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-stone-100">
            The Illuminated Path
          </h2>
          <p className="font-body text-lg md:text-xl text-stone-400 max-w-2xl mx-auto">
            Your journey from vision to launch, simplified into three essential steps
          </p>
        </motion.div>

        {/* The Circuit Timeline */}
        <div className="relative">
          {/* Center Line Container */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 hidden lg:block">
            {/* Base Track - Grey */}
            <div className="absolute inset-0 bg-charcoal-700 rounded-full" />

            {/* Golden Fill - Animates with scroll */}
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-clay-500 via-clay-400 to-clay-500 rounded-full origin-top"
              style={{
                height: lineHeight,
                boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)',
              }}
            />
          </div>

          {/* Mobile Line - Left side */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 lg:hidden">
            {/* Base Track */}
            <div className="absolute inset-0 bg-charcoal-700 rounded-full" />

            {/* Golden Fill */}
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-clay-500 via-clay-400 to-clay-500 rounded-full origin-top"
              style={{
                height: lineHeight,
                boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)',
              }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-24 lg:space-y-32">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              // Calculate when this node should activate (based on scroll progress)
              const nodeActivation = (index + 1) / steps.length;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                    isLeft ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Desktop Zig-Zag Layout */}
                  {/* Left Content (Desktop) */}
                  <div className={`hidden lg:block ${isLeft ? '' : 'order-2'}`}>
                    {isLeft && (
                      <StepCard
                        number={step.number}
                        title={step.title}
                        description={step.description}
                        scrollProgress={scrollYProgress}
                        activationThreshold={nodeActivation}
                      />
                    )}
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 z-10">
                    <motion.div
                      className="relative"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      {/* The Node Circle */}
                      <motion.div
                        className="w-16 h-16 rounded-full bg-charcoal-950 border-2 flex items-center justify-center transition-all duration-500"
                        style={{
                          borderColor: useTransform(
                            scrollYProgress,
                            [nodeActivation - 0.1, nodeActivation],
                            ['rgb(68, 64, 60)', 'rgb(245, 158, 11)'] // charcoal-700 to clay-500
                          ),
                          boxShadow: useTransform(
                            scrollYProgress,
                            [nodeActivation - 0.1, nodeActivation],
                            [
                              '0 0 0px rgba(245, 158, 11, 0)',
                              '0 0 20px rgba(245, 158, 11, 0.5)',
                            ]
                          ),
                        }}
                      >
                        <motion.div
                          style={{
                            color: useTransform(
                              scrollYProgress,
                              [nodeActivation - 0.1, nodeActivation],
                              ['rgb(120, 113, 108)', 'rgb(255, 255, 255)'] // stone-500 to white
                            ),
                          }}
                        >
                          <Icon className="w-8 h-8" strokeWidth={2} />
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Right Content (Desktop) */}
                  <div className={`hidden lg:block ${isLeft ? 'order-2' : ''}`}>
                    {!isLeft && (
                      <StepCard
                        number={step.number}
                        title={step.title}
                        description={step.description}
                        scrollProgress={scrollYProgress}
                        activationThreshold={nodeActivation}
                      />
                    )}
                  </div>

                  {/* Mobile Layout - All cards on right */}
                  <div className="lg:hidden pl-20">
                    <StepCard
                      number={step.number}
                      title={step.title}
                      description={step.description}
                      scrollProgress={scrollYProgress}
                      activationThreshold={nodeActivation}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Step Card Component
interface StepCardProps {
  number: string;
  title: string;
  description: string;
  scrollProgress: any;
  activationThreshold: number;
}

function StepCard({
  number,
  title,
  description,
  scrollProgress,
  activationThreshold,
}: StepCardProps) {
  return (
    <motion.div
      className="relative bg-charcoal-900/80 backdrop-blur-sm border border-white/5 rounded-2xl p-8 overflow-hidden group hover:border-clay-500/20 transition-all duration-500"
      whileHover={{ y: -4 }}
    >
      {/* Background Number */}
      <div className="absolute top-4 right-4 font-display text-[120px] font-black text-white/[0.02] leading-none pointer-events-none select-none">
        {number}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Title - Gold */}
        <h3 className="font-display text-2xl md:text-3xl font-bold text-clay-500 mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="font-body text-base md:text-lg text-stone-400 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Subtle bottom glow on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-clay-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}
