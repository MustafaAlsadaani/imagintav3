import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // THE ABYSS (Backgrounds)
        // Keep the Deep Navy/Midnight from the previous theme. It supports Gold perfectly.
        charcoal: {
          950: '#02040A', // Midnight Void
          900: '#0B1221', // Deep Sea Blue (Surface)
          800: '#151F32', // Lighter Navy (Elevated)
          700: '#1E293B', // Borders
          600: '#334155', // Separators
        },
        // THE ILLUMINATION (Primary Amber/Gold)
        // Formerly Teal. Now the main brand color.
        // Used for: Primary Buttons, Hero Glows, Active States, Logos.
        clay: {
          600: '#D97706', // Dark Amber
          500: '#F59E0B', // Safety Gold (Primary)
          400: '#FBBF24', // Sun Yellow (Highlights)
          300: '#FDE68A', // Pale Gold (Text highlights)
        },
        // THE INFRASTRUCTURE (Secondary Emerald/Teal)
        // Formerly Amber. Now used for Data, Success, and "Tech" signals.
        // Used for: ROI Numbers, Success Checks, Secondary Badges.
        amber: {
          500: '#10B981', // Emerald Green
          400: '#34D399', // Soft Mint
        },
        // TRUST (Synced with Secondary)
        sage: {
          500: '#10B981', // Emerald
        },
        // TEXT (Cool Slate to contrast Warm Gold)
        stone: {
          500: '#64748B',
          400: '#94A3B8',
          300: '#CBD5E1',
          200: '#E2E8F0',
          100: '#F8FAFC', // Pure White
        },
      },
      fontFamily: {
        display: ['var(--font-outfit)', 'sans-serif'],
        body: ['var(--font-jakarta)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
