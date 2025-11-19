'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheck, Mail, Lock } from 'lucide-react';
import { useCursorHover } from '@/hooks/useCursorHover';

const glowAnimation = {
  animate: {
    x: ['0%', '20%', '-10%', '10%', '0%'],
    y: ['0%', '-15%', '10%', '-5%', '0%'],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const cursorHandlers = useCursorHover();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { email });
  };

  return (
    <div className="min-h-screen bg-charcoal-950 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Electric Glow Blob - Security Scanner Effect */}
      <motion.div
        variants={glowAnimation}
        animate="animate"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-clay-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-obsidian rounded-2xl p-8 md:p-10 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8 space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-clay-500/10 border border-clay-500/20 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-clay-500" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="font-display font-bold text-3xl md:text-4xl text-stone-100">
              Member Portal
            </h1>
            <p className="font-body text-stone-400">
              Sign in to access your Imaginta dashboard.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block font-body text-sm font-medium text-stone-300 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-xl text-stone-100 font-body placeholder:text-stone-600 focus:outline-none focus:border-clay-500 focus:ring-2 focus:ring-clay-500/20 transition-all duration-200"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block font-body text-sm font-medium text-stone-300"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="font-body text-sm text-stone-500 hover:text-clay-400 transition-colors duration-200"
                  {...cursorHandlers}
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500 pointer-events-none" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-xl text-stone-100 font-body placeholder:text-stone-600 focus:outline-none focus:border-clay-500 focus:ring-2 focus:ring-clay-500/20 transition-all duration-200"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* Sign In Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="w-full gradient-copper px-6 py-3 rounded-xl font-body font-semibold"
            >
              Sign In
            </motion.button>
          </form>

          {/* Footer - Funnel */}
          <div className="mt-8 pt-6 border-t border-charcoal-700 text-center">
            <p className="font-body text-stone-500 text-sm">
              Not a member yet?{' '}
              <Link
                href="/plan"
                className="font-semibold text-clay-400 hover:text-clay-300 transition-colors duration-200"
                {...cursorHandlers}
              >
                View The Plan
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

