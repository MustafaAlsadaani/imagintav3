'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Twitter, Linkedin, Instagram, Github } from 'lucide-react';

const leftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const socialLinks = [
  { icon: Twitter, label: 'X (Twitter)', href: '#', color: 'hover:text-sky-400' },
  { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-400' },
  { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-pink-400' },
  { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-purple-400' },
];

export default function ContactFormBlock() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative py-24 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* LEFT COLUMN: Direct Channels */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="space-y-3">
              <h2 className="font-outfit font-bold text-3xl md:text-4xl text-stone-100">
                Direct Channels
              </h2>
              <p className="font-jakarta text-stone-400">
                Choose your preferred way to reach out to us.
              </p>
            </div>

            {/* Email Card */}
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-clay-500/50 transition-colors duration-300">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 w-14 h-14 rounded-xl gradient-copper flex items-center justify-center shadow-lg shadow-clay-500/30">
                  <Mail className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <h3 className="font-outfit font-semibold text-xl text-stone-100">
                    Email Us
                  </h3>
                  <a
                    href="mailto:hello@imaginta.com"
                    className="font-jakarta text-lg text-clay-400 hover:text-clay-300 transition-colors"
                  >
                    hello@imaginta.com
                  </a>

                  {/* Status Indicator */}
                  <div className="flex items-center gap-2 pt-2">
                    <div className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
                    <span className="font-jakarta text-sm text-stone-400">
                      Replies within 24h
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Grid */}
            <div className="space-y-4">
              <h3 className="font-outfit font-semibold text-xl text-stone-100">
                Connect on Social
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className={`flex items-center gap-3 p-4 rounded-lg bg-charcoal-950/50 border border-white/10 text-stone-400 hover:bg-white/5 hover:border-white/20 transition-all duration-300 ${social.color}`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-jakarta text-sm">{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Inquiry Form */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <div className="space-y-6">
              {/* Form Header */}
              <div className="space-y-2">
                <h2 className="font-outfit font-bold text-3xl md:text-4xl text-stone-100">
                  Send a Message
                </h2>
                <p className="font-jakarta text-stone-400">
                  Fill out the form and we&apos;ll get back to you shortly.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div>
                  <label
                    htmlFor="name"
                    className="block font-jakarta text-sm font-medium text-stone-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-charcoal-950 border border-white/10 rounded-lg text-stone-100 font-jakarta placeholder:text-stone-600 focus:outline-none focus:border-clay-500 focus:ring-1 focus:ring-clay-500/50 transition-all duration-200"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Input */}
                <div>
                  <label
                    htmlFor="email"
                    className="block font-jakarta text-sm font-medium text-stone-300 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-charcoal-950 border border-white/10 rounded-lg text-stone-100 font-jakarta placeholder:text-stone-600 focus:outline-none focus:border-clay-500 focus:ring-1 focus:ring-clay-500/50 transition-all duration-200"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Interest Select */}
                <div>
                  <label
                    htmlFor="interest"
                    className="block font-jakarta text-sm font-medium text-stone-300 mb-2"
                  >
                    I&apos;m interested in...
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-charcoal-950 border border-white/10 rounded-lg text-stone-100 font-jakarta focus:outline-none focus:border-clay-500 focus:ring-1 focus:ring-clay-500/50 transition-all duration-200"
                  >
                    <option value="">Select an option...</option>
                    <option value="membership">The €3,600 Membership</option>
                    <option value="custom">Custom Project</option>
                    <option value="hello">Just Saying Hi</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div>
                  <label
                    htmlFor="message"
                    className="block font-jakarta text-sm font-medium text-stone-300 mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-charcoal-950 border border-white/10 rounded-lg text-stone-100 font-jakarta placeholder:text-stone-600 focus:outline-none focus:border-clay-500 focus:ring-1 focus:ring-clay-500/50 transition-all duration-200 resize-none"
                    placeholder="Tell us about your business and how we can help..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="w-full gradient-copper hover:brightness-110 text-white font-jakarta font-medium py-4 rounded-xl transition-all duration-200 shadow-lg shadow-clay-500/30 hover:shadow-xl"
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
