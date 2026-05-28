"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

/**
 * useReducedMotion — returns true when the user prefers reduced motion.
 * Wraps Framer Motion's built-in hook for a consistent import path.
 */
export function useReducedMotion(): boolean {
  return useFramerReducedMotion() ?? false;
}
