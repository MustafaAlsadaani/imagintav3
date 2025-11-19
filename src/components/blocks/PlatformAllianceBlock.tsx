'use client';

import { useState } from 'react';
import { useCursorHover } from '@/hooks/useCursorHover';

interface PlatformProps {
  name: string;
  brandColor: string;
}

// Brand color mapping for each platform
const platformBrandColors: Record<string, string> = {
  'Nvidia': '#76B900', // Neo Green
  'Xai': '#000000', // Black (X.AI brand)
  'OpenAI': '#10A37F', // Teal Green
  'Google': '#4285F4', // Google Blue
  'Meta': '#0084FF', // Meta Blue
  'Shopify': '#96BF48', // Shopify Green
  'Microsoft': '#0078D4', // Microsoft Blue
  'Stripe': '#635BFF', // Stripe Purple
  'WordPress': '#21759B', // WordPress Blue
  'Adobe': '#FF0000', // Adobe Red
  'Figma': '#F24E1E', // Figma Orange
  'Vercel': '#000000', // Vercel Black
  'Mailchimp': '#FFE01B', // Mailchimp Yellow
  'Apple': '#000000', // Apple Black
  'Android': '#3DDC84', // Android Green
};

const platforms: PlatformProps[] = [
  { name: 'Google', brandColor: platformBrandColors['Google'] },
  { name: 'Meta', brandColor: platformBrandColors['Meta'] },
  { name: 'Shopify', brandColor: platformBrandColors['Shopify'] },
  { name: 'Microsoft', brandColor: platformBrandColors['Microsoft'] },
  { name: 'Stripe', brandColor: platformBrandColors['Stripe'] },
  { name: 'WordPress', brandColor: platformBrandColors['WordPress'] },
  { name: 'Adobe', brandColor: platformBrandColors['Adobe'] },
  { name: 'Figma', brandColor: platformBrandColors['Figma'] },
  { name: 'Vercel', brandColor: platformBrandColors['Vercel'] },
  { name: 'Mailchimp', brandColor: platformBrandColors['Mailchimp'] },
  { name: 'Apple', brandColor: platformBrandColors['Apple'] },
  { name: 'Android', brandColor: platformBrandColors['Android'] },
  { name: 'Nvidia', brandColor: platformBrandColors['Nvidia'] },
  { name: 'Xai', brandColor: platformBrandColors['Xai'] },
  { name: 'OpenAI', brandColor: platformBrandColors['OpenAI'] },
];

// Platform Typography Component
function PlatformName({ name, brandColor }: PlatformProps) {
  const [isHovered, setIsHovered] = useState(false);
  const cursorHandlers = useCursorHover('link');

  const handleMouseEnter = () => {
    setIsHovered(true);
    cursorHandlers.onMouseEnter();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    cursorHandlers.onMouseLeave();
  };

  // Handle black/dark colors with white glow for better visibility
  const isBlackBrand = brandColor === '#000000';
  const hoverColor = isBlackBrand ? '#FFFFFF' : brandColor;
  const glowColor = isBlackBrand ? '#FFFFFF' : brandColor;

  return (
    <div
      className="flex-shrink-0 group cursor-pointer relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Brand Color Glow Effect */}
      {isHovered && (
        <div
          className="absolute inset-0 blur-xl opacity-30 -z-10 transition-opacity duration-300"
          style={{
            backgroundColor: glowColor,
            transform: 'scale(1.2)',
          }}
        />
      )}

      <span
        className="font-display text-2xl md:text-3xl lg:text-4xl font-bold transition-all duration-300 ease-out whitespace-nowrap relative z-10"
        style={{
          color: isHovered ? hoverColor : '#737373',
          opacity: isHovered ? 1 : 0.5,
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          textShadow: isHovered
            ? isBlackBrand
              ? `0 0 20px ${glowColor}60, 0 0 40px ${glowColor}40, 0 0 60px ${glowColor}20`
              : `0 0 20px ${glowColor}40, 0 0 40px ${glowColor}20`
            : 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          ...(isHovered && isBlackBrand && {
            WebkitTextStroke: '0.5px rgba(255, 255, 255, 0.3)',
          }),
        }}
      >
        {name}
      </span>
    </div>
  );
}

export default function PlatformAllianceBlock() {
  // Duplicate platforms array for seamless infinite loop
  const duplicatedPlatforms = [...platforms, ...platforms];

  return (
    <section className="py-24 lg:py-32 bg-charcoal-950 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-clay-500/[0.01] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-900/60 border border-charcoal-800/80 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-clay-400 animate-pulse" />
            <span className="font-body text-xs text-stone-500 uppercase tracking-widest font-semibold">
              Powered by Industry Leaders
            </span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5">
            The Living{' '}
            <span className="bg-gradient-to-r from-clay-400 via-clay-300 to-clay-400 bg-clip-text text-transparent">
              Ecosystem
            </span>
          </h2>

          <p className="font-body text-base md:text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
            Seamlessly integrated with the world&apos;s most trusted platforms
          </p>
        </div>

        {/* Infinite Scrolling Marquee */}
        <div className="relative py-8">
          {/* Deep Gradient Masks - Fade logos into the void */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
            }}
          />

          {/* Scrolling Track Container */}
          <div className="overflow-hidden">
            <div
              className="flex gap-12 md:gap-16 lg:gap-20"
              style={{
                animation: 'marquee 60s linear infinite',
                width: 'fit-content',
              }}
            >
              {duplicatedPlatforms.map((platform, index) => (
                <PlatformName
                  key={`${platform.name}-${index}`}
                  name={platform.name}
                  brandColor={platform.brandColor}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Stats/Tagline */}
        <div className="text-center mt-16 lg:mt-20">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-stone-600">
            <span className="font-body text-xs md:text-sm font-medium">
              Enterprise-Grade Security
            </span>
            <span className="w-1 h-1 rounded-full bg-stone-700" />
            <span className="font-body text-xs md:text-sm font-medium">99.9% Uptime SLA</span>
            <span className="w-1 h-1 rounded-full bg-stone-700" />
            <span className="font-body text-xs md:text-sm font-medium">
              Trusted by Thousands
            </span>
          </div>
        </div>
      </div>

      {/* CSS Keyframe Animation for GPU-Accelerated Scrolling */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
