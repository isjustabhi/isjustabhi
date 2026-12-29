"use client";

import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function useIntroReady() {
  return true;
}

export function BuildIn({
  children,
  className,
  delay = 0,
  amount = 0.12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const hidden = { opacity: 0, y: 10 };
  const shown = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : hidden}
      whileInView={reduce ? undefined : shown}
      viewport={{ once: true, amount, margin: "0px 0px -2% 0px" }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
