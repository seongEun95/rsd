import type { Transition, Variants } from "framer-motion";

/** Shared easing curve: out-expo feel (150–250ms range) */
export const ease = [0.22, 1, 0.36, 1] as const;

// ---------------------------------------------------------------------------
// Transitions
// ---------------------------------------------------------------------------

export const pageTransition: Transition = {
  duration: 0.2,
  ease,
};

export const fastTransition: Transition = {
  duration: 0.15,
  ease,
};

// ---------------------------------------------------------------------------
// Page-level variants
// ---------------------------------------------------------------------------

/** Wrap the top-level section of a view with these to get page fade+slide */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  enter: { opacity: 1, y: 0, transition: pageTransition },
  exit: { opacity: 0, y: -4, transition: { duration: 0.15, ease } },
};

// ---------------------------------------------------------------------------
// Card / grid stagger
// ---------------------------------------------------------------------------

/**
 * Parent container — apply to a grid/flex wrapper.
 * Children should use `cardItem`.
 */
export const cardContainer: Variants = {
  initial: {},
  enter: {
    transition: { staggerChildren: 0.04, delayChildren: 0.02 },
  },
};

/** Individual stagger child — apply to each card in the grid */
export const cardItem: Variants = {
  initial: { opacity: 0, y: 8 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease },
  },
};

// ---------------------------------------------------------------------------
// Interactive micro-animations
// ---------------------------------------------------------------------------

/** Clickable card hover lift — spread onto motion.div */
export const hoverLift = {
  whileHover: { y: -2 },
  whileTap: { y: 0, scale: 0.995 },
  transition: { duration: 0.12, ease },
};

/** Subtle scale pop for icon buttons */
export const buttonTap = {
  whileTap: { scale: 0.94 },
  transition: { duration: 0.1, ease },
};

// ---------------------------------------------------------------------------
// List item stagger (for rows in a table/list view)
// ---------------------------------------------------------------------------

export const listContainer: Variants = {
  initial: {},
  enter: {
    transition: { staggerChildren: 0.03, delayChildren: 0 },
  },
};

export const listItem: Variants = {
  initial: { opacity: 0, x: -6 },
  enter: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.16, ease },
  },
};

// ---------------------------------------------------------------------------
// Fade-in only (no translate) — for overlays, charts entering
// ---------------------------------------------------------------------------

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.2, ease } },
  exit: { opacity: 0, transition: { duration: 0.15, ease } },
};

// ---------------------------------------------------------------------------
// Slide-in from right (for drawer / detail panels)
// ---------------------------------------------------------------------------

export const slideInRight: Variants = {
  initial: { opacity: 0, x: 24 },
  enter: { opacity: 1, x: 0, transition: { duration: 0.22, ease } },
  exit: { opacity: 0, x: 24, transition: { duration: 0.15, ease } },
};
