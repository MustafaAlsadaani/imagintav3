'use client';

import { useCursor } from '@/context/CursorContext';

type CursorType = 'default' | 'hover' | 'button' | 'link' | 'text';

/**
 * Hook that provides cursor hover handlers for interactive elements
 *
 * @param type - The cursor type to use on hover ('hover', 'button', 'link', 'text')
 *
 * @example
 * // For general hover effect
 * const cursorHandlers = useCursorHover();
 * <div {...cursorHandlers}>Content</div>
 *
 * @example
 * // For buttons
 * const buttonHandlers = useCursorHover('button');
 * <button {...buttonHandlers}>Click me</button>
 *
 * @example
 * // For links
 * const linkHandlers = useCursorHover('link');
 * <a {...linkHandlers}>Link</a>
 */
export function useCursorHover(type: CursorType = 'hover') {
  const { setCursorType } = useCursor();

  return {
    onMouseEnter: () => setCursorType(type),
    onMouseLeave: () => setCursorType('default'),
  };
}
