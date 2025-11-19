'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCursorHover } from '@/hooks/useCursorHover';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/plan', label: 'The Plan' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const linkHoverHandlers = useCursorHover('link');
  const buttonHoverHandlers = useCursorHover('button');

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Enhanced Glass-morphic Navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="relative"
          animate={{
            backgroundColor: isScrolled
              ? 'rgba(2, 4, 10, 0.8)'
              : 'rgba(2, 4, 10, 0)',
            backdropFilter: isScrolled ? 'blur(20px) saturate(100%)' : 'blur(0px)',
            borderBottomColor: isScrolled
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(255, 255, 255, 0)',
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            boxShadow: isScrolled
              ? '0 1px 0 rgba(0, 0, 0, 0.1)'
              : 'none',
          }}
        >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="flex items-center justify-between transition-all duration-300"
            animate={{
              height: isScrolled ? '72px' : '88px',
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              {...linkHoverHandlers}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-clay-400"
                transition={{ duration: 0.3 }}
              />
              <span className="font-display font-bold text-xl text-white group-hover:text-clay-400 transition-colors duration-200">
                Imaginta
              </span>
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-5 py-2.5 group"
                  {...linkHoverHandlers}
                >
                  <motion.span
                    className={`font-body text-[15px] tracking-wide transition-all duration-200 relative z-10 ${
                      isActiveLink(link.href)
                        ? 'text-white font-semibold'
                        : 'text-stone-400 group-hover:text-white'
                    }`}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}
                  </motion.span>

                  {/* Subtle hover background */}
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-white/5"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />

                  {/* Active state indicator */}
                  {isActiveLink(link.href) && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-clay-400"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Buttons - Right */}
            <div className="hidden md:flex items-center gap-4">
              {/* Login Link */}
              <Link
                href="/login"
                className="font-body text-[15px] font-medium text-stone-400 hover:text-white transition-colors duration-200 px-5 py-2.5 rounded-lg"
                {...linkHoverHandlers}
              >
                Login
              </Link>

              {/* Get Started Button */}
              <Link
                href="/get-started"
                className="relative"
                {...buttonHoverHandlers}
              >
                <motion.div
                  className="px-7 py-3 rounded-full bg-clay-500 font-body font-semibold text-[15px] text-black transition-all duration-200"
                  whileHover={{ backgroundColor: '#FBBF24' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                </motion.div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={toggleMobileMenu}
              className="md:hidden text-stone-400 hover:text-white transition-colors relative z-50"
              aria-label="Toggle menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              {...buttonHoverHandlers}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
        </motion.div>
      </motion.nav>

      {/* Premium Dropdown Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Dropdown Container */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
              }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 30,
                mass: 0.8,
              }}
              className="fixed left-0 right-0 z-50 md:hidden px-4"
              style={{
                top: isScrolled ? '72px' : '88px',
              }}
            >
              {/* Clean Panel */}
              <motion.div
                className="bg-charcoal-900/98 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
                style={{
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                }}
              >

                {/* Navigation Links */}
                <nav className="py-3 px-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.05,
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`relative block px-5 py-3.5 rounded-xl transition-all duration-300 group ${
                          isActiveLink(link.href)
                            ? 'bg-clay-500/10'
                            : 'hover:bg-white/5'
                        }`}
                        {...linkHoverHandlers}
                      >
                        {/* Active Indicator */}
                        {isActiveLink(link.href) && (
                          <motion.div
                            layoutId="mobileActiveIndicator"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-clay-400"
                            transition={{
                              type: 'spring',
                              stiffness: 400,
                              damping: 30,
                            }}
                          />
                        )}

                        {/* Link Content */}
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-body text-[16px] transition-colors duration-300 ${
                              isActiveLink(link.href)
                                ? 'text-white font-semibold'
                                : 'text-stone-400 group-hover:text-white'
                            }`}
                          >
                            {link.label}
                          </span>

                          {/* Hover Arrow */}
                          <motion.div
                            className={`transition-colors duration-300 ${
                              isActiveLink(link.href)
                                ? 'text-clay-400'
                                : 'text-stone-600 group-hover:text-clay-400'
                            }`}
                            initial={{ x: -5, opacity: 0 }}
                            whileHover={{ x: 0, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M6 12L10 8L6 4"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </motion.div>
                        </div>

                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-charcoal-700 to-transparent mx-4" />

                {/* CTA Buttons */}
                <div className="py-4 px-2 space-y-2.5">
                  {/* Login Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 30 }}
                  >
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="relative block w-full text-center font-body text-[15px] font-medium text-stone-400 hover:text-white border border-charcoal-700 hover:border-charcoal-600 px-6 py-3.5 rounded-xl transition-all duration-300 group overflow-hidden"
                      {...linkHoverHandlers}
                    >
                      <span className="relative z-10">Member Login</span>
                      <motion.div
                        className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      />
                    </Link>
                  </motion.div>

                  {/* Get Started Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, type: 'spring', stiffness: 400, damping: 30 }}
                  >
                    <Link
                      href="/get-started"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="relative block w-full text-center font-body text-[15px] font-semibold text-white px-6 py-3.5 rounded-xl transition-all duration-300 overflow-hidden group"
                      {...buttonHoverHandlers}
                    >
                      <motion.div
                        className="absolute inset-0 bg-clay-500 rounded-xl"
                        whileHover={{ backgroundColor: '#FBBF24' }}
                        transition={{ duration: 0.2 }}
                      />
                      <span className="relative z-10">Get Started</span>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
