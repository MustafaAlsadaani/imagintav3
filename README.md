# Imaginta - Premium Digital Agency

A modern, premium digital agency website built with Next.js 15 and the "Warm Dark" design system.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animation:** Framer Motion
- **Utils:** clsx, tailwind-merge

## Design System - "Warm Dark"

### Color Palette

**Charcoal (Backgrounds & Surfaces)**
- `charcoal-950`: #0a0a09 - Deepest black (warm)
- `charcoal-900`: #18181b - Main background
- `charcoal-800`: #1c1917 - Cards
- `charcoal-700`: #292524 - Surface elevated
- `charcoal-600`: #3f3a36 - Borders

**Stone (Text)**
- `stone-500`: #78716c - Muted text
- `stone-400`: #a8a29e - Secondary text
- `stone-300`: #d6d3d1 - Primary text
- `stone-100`: #f5f5f4 - Headings (White-ish)

**Clay (Primary Accent)**
- `clay-600`: #9c6644 - Hover
- `clay-500`: #c17a5a - Primary Accent
- `clay-400`: #d4906f - Light Accent

**Sage (Trust/Success)**
- `sage-500`: #6b9080 - Trust/Success indicator

### Typography

- **Display Font:** Outfit (for headings)
- **Body Font:** Plus Jakarta Sans (for body text)

## Project Structure

```
imaginta/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with fonts
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles + Tailwind
│   ├── components/
│   │   ├── blocks/          # Major page sections
│   │   └── ui/              # Atomic UI components
│   └── lib/
│       └── utils.ts         # cn() utility for className merging
├── tailwind.config.ts       # Warm Dark theme configuration
├── tsconfig.json
└── package.json
```

## Getting Started

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Utils

The `cn()` function in `src/lib/utils.ts` combines `clsx` and `tailwind-merge` for efficient className management:

```tsx
import { cn } from "@/lib/utils";

<div className={cn("base-class", condition && "conditional-class")} />
```

## Next Steps

1. Build UI components in `src/components/ui/`
2. Create page sections in `src/components/blocks/`
3. Add pages in `src/app/`
4. Implement animations with Framer Motion
5. Add icons with Lucide React
