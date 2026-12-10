"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Scroll-reveal: short rise + fade once per element; opacity-only under reduced motion. */
export function Reveal({ delay = 0, y = 14, children, ...rest }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.23, 1, 0.32, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{lead}</p>}
    </Reveal>
  );
}
