"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { TechIcon } from "./TechIcon";

/**
 * The hero's 3D piece: the four layers of a full-stack app as floating glass
 * plates. A request packet drops through them on a loop, the stack follows the
 * pointer, and hovering spreads the layers apart. Pure CSS 3D + Motion, no WebGL.
 */
const layers = [
  { name: "Client", tech: ["React.js", "Next.js", "TypeScript"], color: "var(--client)" },
  { name: "API", tech: ["Node.js", "Express.js", "JWT"], color: "var(--fg)" },
  { name: "Realtime", tech: ["Socket.io", "WebRTC"], color: "var(--realtime)" },
  { name: "Data", tech: ["PostgreSQL", "MongoDB", "Prisma ORM"], color: "var(--data)" },
];

export function Stack3D() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(false);

  // Pointer position, -0.5..0.5, smoothed with a spring so the tilt never snaps.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [62, 48]);
  const rotateZ = useTransform(sx, [-0.5, 0.5], [-36, -54]);

  const gap = spread ? 74 : 54;

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && setSpread(true)}
      onPointerLeave={() => {
        setSpread(false);
        px.set(0);
        py.set(0);
      }}
      className="relative mx-auto grid aspect-square w-full max-w-[460px] place-items-center [perspective:1400px]"
      role="img"
      aria-label="A full-stack app as four layers: client, API, realtime and data"
    >
      {/* soft glow under the stack */}
      <div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--client)_28%,transparent),transparent)] blur-2xl" />

      <motion.div
        aria-hidden="true"
        className="relative h-[58%] w-[58%] [transform-style:preserve-3d]"
        style={reduce ? { rotateX: 55, rotateZ: -45 } : { rotateX, rotateZ }}
      >
        {layers.map((l, i) => {
          const z = (layers.length - 1 - i) * gap;
          return (
            <motion.div
              key={l.name}
              className="absolute inset-0 [transform-style:preserve-3d]"
              animate={reduce ? { z } : { z: [z, z + 8, z] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { z: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 } }
              }
            >
              <div
                className="absolute inset-0 rounded-[22px] border backdrop-blur-[2px] transition-[border-color,box-shadow] duration-300"
                style={{
                  borderColor: `color-mix(in oklab, ${l.color} 45%, transparent)`,
                  background: `linear-gradient(135deg, color-mix(in oklab, ${l.color} 16%, var(--bg-raised)) 0%, color-mix(in oklab, var(--bg-raised) 88%, transparent) 70%)`,
                  boxShadow: spread
                    ? `0 0 0 1px color-mix(in oklab, ${l.color} 25%, transparent), 0 30px 60px -20px color-mix(in oklab, ${l.color} 45%, transparent)`
                    : `0 24px 50px -24px rgba(0,0,0,0.55)`,
                }}
              />
              {/* label + icons, printed on the plate */}
              <div className="absolute inset-0 flex flex-col justify-between p-[9%]">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: l.color }}>
                  {String(i + 1).padStart(2, "0")} · {l.name}
                </span>
                <div className="flex gap-2.5">
                  {l.tech.map((t) => (
                    <span key={t} className="grid size-9 place-items-center rounded-xl border border-line bg-bg/70 text-fg">
                      <TechIcon name={t} size={16} />
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* request packet: falls through every layer, then starts again */}
        {!reduce && (
          <motion.span
            className="absolute left-1/2 top-1/2 -ml-2 -mt-2 size-4 rounded-full bg-client shadow-[0_0_24px_6px_color-mix(in_oklab,var(--client)_70%,transparent)]"
            animate={{ z: [3 * gap + 60, -10], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: [0.45, 0, 0.55, 1], repeatDelay: 0.6 }}
          />
        )}
      </motion.div>
    </div>
  );
}
