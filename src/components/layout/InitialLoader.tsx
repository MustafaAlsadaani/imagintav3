'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGINTA_LETTERS = ['I', 'M', 'A', 'G', 'I', 'N', 'T', 'A'];

export default function InitialLoader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock body scroll immediately
    document.body.style.overflow = 'hidden';

    // Phase 2: Progress Bar Animation (0.5s - 2.5s)
    const progressStartTimer = setTimeout(() => {
      const startTime = Date.now();
      const duration = 2000; // 2 seconds (from 0.5s to 2.5s)
      const interval = 16; // ~60fps

      const progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const newProgress = Math.min((elapsed / duration) * 100, 100);
        setProgress(newProgress);

        if (newProgress >= 100) {
          clearInterval(progressInterval);
        }
      }, interval);

      return () => clearInterval(progressInterval);
    }, 500); // Start at 0.5s

    // Exit at exactly 3 seconds
    const exitTimer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = '';
    }, 3000);

    // Cleanup
    return () => {
      clearTimeout(progressStartTimer);
      clearTimeout(exitTimer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <>
      {/* Render children immediately - Overlay Pattern */}
      <div className="relative z-0">
        {children}
      </div>

      {/* Loader Overlay - Fixed on top */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              y: '-100%',
              transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            className="fixed inset-0 z-50 bg-charcoal-950 flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Content Container */}
            <div className="flex flex-col items-center">
              {/* Phase 1: Staggered Typography Entrance (0s - 1.2s) */}
              <div className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white flex">
                {IMAGINTA_LETTERS.map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    initial={{
                      y: 20,
                      opacity: 0,
                      filter: 'blur(10px)',
                    }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      filter: 'blur(0px)',
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.05, // 50ms stagger between letters
                      ease: [0.22, 1, 0.36, 1], // Custom easeOut curve
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* Phase 2: The Precision Progress Bar (0.5s - 2.5s) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="mt-6 w-48 h-[2px] bg-charcoal-800 rounded-full overflow-hidden"
              >
                <motion.div
                  className="h-full bg-clay-500 rounded-full"
                  style={{
                    width: `${progress}%`,
                  }}
                  transition={{
                    duration: 0.1,
                    ease: 'easeOut', // Starts fast, lands softly
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
