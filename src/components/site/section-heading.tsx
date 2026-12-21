"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  compact,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  /** Narrow layout for sticky side columns. */
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={
        compact
          ? "mb-8"
          : "mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      }
    >
      <div className="max-w-2xl">
        <p className="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-accent/50" />
          <span className="text-muted-foreground">{eyebrow}</span>
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action}
    </motion.div>
  );
}
