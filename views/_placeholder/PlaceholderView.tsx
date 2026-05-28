"use client";

import { motion } from "framer-motion";
import { pageVariants } from "@/lib/utils/motion";

export function PlaceholderView({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.section
      initial="initial"
      animate="enter"
      variants={pageVariants}
      className="flex h-full min-h-[60vh] flex-col items-start justify-center gap-3"
    >
      <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
        Coming soon
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
        {title}
      </h2>
      <p className="max-w-xl text-sm leading-6 text-[var(--color-text-secondary)]">
        {description}
      </p>
    </motion.section>
  );
}
