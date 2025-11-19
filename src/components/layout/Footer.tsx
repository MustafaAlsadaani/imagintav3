'use client';

import Link from 'next/link';
import { Twitter, Linkedin, Instagram, Github, Youtube, ExternalLink } from 'lucide-react';
import { useCursorHover } from '@/hooks/useCursorHover';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/membership', label: 'The Membership' },
  { href: '/process', label: 'Our Process' },
  { href: '/faq', label: 'FAQ' },
];

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/cookies', label: 'Cookie Policy' },
];

const socialLinks = [
  {
    href: 'https://github.com/imaginta',
    icon: Github,
    label: 'GitHub',
    description: 'See how we build.'
  },
  {
    href: 'https://linkedin.com/company/imaginta',
    icon: Linkedin,
    label: 'LinkedIn',
    description: 'Connect with the founders.'
  },
  {
    href: 'https://youtube.com/@imaginta',
    icon: Youtube,
    label: 'YouTube',
    description: 'Watch our creative process.'
  },
  {
    href: 'https://tiktok.com/@imaginta',
    icon: ExternalLink,
    label: 'TikTok',
    description: 'Watch our creative process.'
  },
  {
    href: 'https://twitter.com/imaginta',
    icon: Twitter,
    label: 'X (Twitter)',
    description: 'Real-time updates.'
  },
  {
    href: 'https://instagram.com/imaginta',
    icon: Instagram,
    label: 'Instagram',
    description: 'Visual portfolio.'
  },
];

export default function Footer() {
  const cursorHandlers = useCursorHover();

  return (
    <footer className="bg-charcoal-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block" {...cursorHandlers}>
              <span className="font-outfit font-bold text-2xl text-white">
                Imaginta
              </span>
            </Link>
            <p className="font-jakarta text-stone-400 text-sm leading-relaxed">
              Your Global Digital Partner.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-outfit font-semibold text-stone-100 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-jakarta text-stone-400 hover:text-clay-400 text-sm transition-colors duration-200"
                    {...cursorHandlers}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="space-y-4">
            <h3 className="font-outfit font-semibold text-stone-100 text-sm uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-jakarta text-stone-400 hover:text-clay-400 text-sm transition-colors duration-200"
                    {...cursorHandlers}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect with the Pulse */}
          <div className="space-y-4">
            <h3 className="font-outfit font-semibold text-stone-100 text-sm uppercase tracking-wider">
              Connect with the Pulse
            </h3>

            {/* Email */}
            <a
              href="mailto:hello@imaginta.com"
              className="font-jakarta text-stone-300 hover:text-clay-400 text-sm transition-colors duration-200 inline-block mb-2"
              {...cursorHandlers}
            >
              hello@imaginta.com
            </a>

            {/* Social Links with One-Liners */}
            <div className="space-y-3 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 transition-all duration-200"
                    {...cursorHandlers}
                  >
                    <Icon className="w-4 h-4 text-stone-500 group-hover:text-clay-400 transition-colors duration-200 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-jakarta text-stone-400 group-hover:text-clay-400 text-sm transition-colors duration-200">
                        <span className="font-semibold">{social.label}</span>
                      </div>
                      <div className="font-jakarta text-stone-600 group-hover:text-stone-500 text-xs transition-colors duration-200">
                        {social.description}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-white/5">
          <p className="font-jakarta text-stone-600 text-sm text-center">
            © 2025 Imaginta Creative. Operating Globally.
          </p>
        </div>
      </div>
    </footer>
  );
}
