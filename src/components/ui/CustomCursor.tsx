'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '@/context/CursorContext';

export default function CustomCursor() {
  const { cursorType } = useCursor();
  const [isMobile, setIsMobile] = useState(false);

  // Mouse position tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Refined spring physics for smoother follow
  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device is mobile/touch
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Track mouse movement
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('resize', checkMobile);
    };
  }, [cursorX, cursorY]);

  // Don't render on mobile
  if (isMobile) return null;

  // Cursor state configurations
  const getCursorConfig = () => {
    switch (cursorType) {
      case 'button':
        return {
          dotSize: 0,
          ringSize: 50,
          ringColor: 'rgba(139, 92, 246, 0.4)',
          ringBorder: '2px',
          ringOpacity: 1,
          scale: 1,
        };
      case 'link':
        return {
          dotSize: 6,
          ringSize: 40,
          ringColor: 'rgba(139, 92, 246, 0.3)',
          ringBorder: '2px',
          ringOpacity: 1,
          scale: 1,
        };
      case 'text':
        return {
          dotSize: 4,
          ringSize: 30,
          ringColor: 'rgba(139, 92, 246, 0.2)',
          ringBorder: '1.5px',
          ringOpacity: 0.8,
          scale: 1,
        };
      case 'hover':
        return {
          dotSize: 4,
          ringSize: 45,
          ringColor: 'rgba(139, 92, 246, 0.3)',
          ringBorder: '2px',
          ringOpacity: 0.7,
          scale: 1,
        };
      default:
        return {
          dotSize: 4,
          ringSize: 32,
          ringColor: 'rgba(255, 255, 255, 0.8)',
          ringBorder: '1.5px',
          ringOpacity: 1,
          scale: 1,
        };
    }
  };

  const config = getCursorConfig();
  const isInteractive = cursorType !== 'default';

  return (
    <>
      {/* The Dot - Instant position */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: config.dotSize,
          height: config.dotSize,
          backgroundColor: isInteractive ? 'rgba(139, 92, 246, 1)' : 'rgba(255, 255, 255, 1)',
          boxShadow: isInteractive
            ? '0 0 20px rgba(139, 92, 246, 0.6), 0 0 40px rgba(139, 92, 246, 0.3)'
            : '0 0 10px rgba(255, 255, 255, 0.5)',
        }}
        transition={{
          width: { duration: 0.3, ease: 'easeOut' },
          height: { duration: 0.3, ease: 'easeOut' },
          backgroundColor: { duration: 0.2 },
          boxShadow: { duration: 0.3 },
        }}
      />

      {/* The Ring - Smooth spring follow */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border-solid"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: config.ringSize,
          height: config.ringSize,
          borderWidth: config.ringBorder,
          borderColor: config.ringColor,
          opacity: config.ringOpacity,
          scale: config.scale,
        }}
        transition={{
          width: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
          height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
          borderColor: { duration: 0.3 },
          borderWidth: { duration: 0.3 },
          opacity: { duration: 0.3 },
          scale: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        }}
      />

      {/* Glow Ring for interactive states */}
      {isInteractive && (
        <motion.div
          className="fixed top-0 left-0 rounded-full pointer-events-none z-[9997] bg-violet-500/20 blur-xl"
          style={{
            x: cursorXSpring,
            y: cursorYSpring,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            width: config.ringSize + 20,
            height: config.ringSize + 20,
            opacity: 0.15,
            scale: 1,
          }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{
            duration: 0.4,
            ease: 'easeOut',
          }}
        />
      )}
    </>
  );
}
