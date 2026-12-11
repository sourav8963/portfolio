"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number; x?: number };

/** Scroll-reveal: a short slide (up by default, or sideways with `x`) + fade, once. Opacity-only under reduced motion. */
export function Reveal({ delay = 0, y, x, children, ...rest }: Props) {
  const reduce = useReducedMotion();
  const from = x !== undefined ? { x, y: y ?? 0 } : { x: 0, y: y ?? 14 };
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <Reveal x={-20} className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{lead}</p>}
    </Reveal>
  );
}
