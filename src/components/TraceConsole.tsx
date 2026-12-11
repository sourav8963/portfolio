"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TechIcon } from "./TechIcon";
import { cn } from "@/lib/cn";

type Layer = "client" | "api" | "realtime" | "data";

const nodes: { id: Layer; label: string; tech: string[]; color: string }[] = [
  { id: "client", label: "Client", tech: ["React.js", "Next.js", "TypeScript"], color: "var(--client)" },
  { id: "api", label: "API", tech: ["Node.js", "Express.js", "JWT"], color: "var(--fg)" },
  { id: "realtime", label: "Realtime", tech: ["Socket.io", "WebRTC"], color: "var(--realtime)" },
  { id: "data", label: "Data", tech: ["PostgreSQL", "MongoDB", "Prisma ORM"], color: "var(--data)" },
];

type Step = { at: Layer; log: string; ms: number };
type Scenario = { name: string; steps: Step[] };

/** Simulated request traces that mirror how my projects are built. Illustrative timings. */
const scenarios: Scenario[] = [
  {
    name: "GET /api/workspaces/:id/tasks",
    steps: [
      { at: "client", log: "→ GET /api/workspaces/42/tasks", ms: 0 },
      { at: "api", log: "auth  jwt ok · role=member", ms: 3 },
      { at: "data", log: "prisma task.findMany  12 rows", ms: 9 },
      { at: "api", log: "← 200 OK  application/json", ms: 14 },
      { at: "client", log: "render <TaskBoard/>  12 cards", ms: 18 },
    ],
  },
  {
    name: "socket message:send",
    steps: [
      { at: "client", log: "→ emit message:send", ms: 0 },
      { at: "realtime", log: "gateway  room=ws_42  presence 5", ms: 2 },
      { at: "data", log: "insert message  id=m_981", ms: 6 },
      { at: "realtime", log: "broadcast → 4 peers", ms: 8 },
      { at: "client", log: "← message:new  delivered", ms: 11 },
    ],
  },
  {
    name: "POST /api/auth/login",
    steps: [
      { at: "client", log: "→ POST /api/auth/login", ms: 0 },
      { at: "api", log: "validate body · rate-limit ok", ms: 2 },
      { at: "data", log: "users.findOne · bcrypt.compare ✓", ms: 41 },
      { at: "api", log: "sign jwt  exp=15m", ms: 44 },
      { at: "client", log: "← 200 OK  set session", ms: 47 },
    ],
  },
];

const STEP_MS = 620;

export function TraceConsole() {
  const reduce = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const run = useCallback(
    (idx: number) => {
      clear();
      setScenarioIdx(idx);
      setRunning(true);
      const steps = scenarios[idx].steps;
      if (reduce) {
        setStep(steps.length - 1);
        setRunning(false);
        return;
      }
      setStep(-1);
      steps.forEach((_, i) => {
        timers.current.push(window.setTimeout(() => setStep(i), 250 + i * STEP_MS));
      });
      timers.current.push(window.setTimeout(() => setRunning(false), 250 + steps.length * STEP_MS));
    },
    [reduce],
  );

  // Autoplay once on mount, then cycle gently while the tab is visible.
  useEffect(() => {
    const first = window.setTimeout(() => run(0), 0);
    let i = 0;
    const loop = window.setInterval(() => {
      if (document.hidden || reduce) return;
      i = (i + 1) % scenarios.length;
      run(i);
    }, 7000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
      clear();
    };
  }, [run, reduce]);

  const steps = scenarios[scenarioIdx].steps;
  const current = step >= 0 ? steps[step].at : null;
  const nodeIndex = (id: Layer) => nodes.findIndex((n) => n.id === id);
  const total = step >= 0 ? steps[step].ms : 0;

  return (
    <div className="card overflow-hidden" aria-label="Simulated full-stack request trace">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="ml-2 font-mono text-[11.5px] text-subtle">trace.live</span>
        </div>
        <button
          type="button"
          onClick={() => run((scenarioIdx + 1) % scenarios.length)}
          className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11.5px] text-muted transition-colors hover:border-line-strong hover:text-fg active:scale-[0.97]"
        >
          <Play size={11} aria-hidden="true" className={cn(running && "text-ok")} />
          Send request
        </button>
      </div>

      <div className="grid">
        {/* Stack diagram */}
        <div className="dot-grid relative border-b border-line p-4">
          <ol className="relative grid gap-3">
            <span aria-hidden="true" className="absolute bottom-6 left-[17px] top-6 w-px bg-line-strong" />
            {nodes.map((n) => {
              const on = current === n.id;
              return (
                <li key={n.id} className="relative flex items-center gap-3">
                  <span
                    className={cn(
                      "relative z-10 grid size-[35px] shrink-0 place-items-center rounded-[11px] border bg-raised transition-[border-color,transform] duration-300",
                      on ? "scale-105" : "border-line",
                    )}
                    style={on ? { borderColor: n.color, color: n.color } : undefined}
                  >
                    <TechIcon name={n.tech[0]} size={16} className={cn("transition-colors duration-300", !on && "text-subtle")} />
                  </span>
                  <div className="min-w-0">
                    <div className={cn("text-[13px] font-medium transition-colors duration-300", on ? "text-fg" : "text-muted")}>{n.label}</div>
                    <div className="truncate font-mono text-[11px] text-subtle">{n.tech.join(" · ")}</div>
                  </div>
                </li>
              );
            })}
            {/* Packet */}
            {current && (
              <motion.span
                aria-hidden="true"
                className="absolute left-[13px] z-20 size-[9px] rounded-full"
                style={{ background: nodes[nodeIndex(current)].color, top: 0 }}
                initial={false}
                animate={{ y: nodeIndex(current) * 47 + 13 }}
                transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.12 }}
              />
            )}
          </ol>
        </div>

        {/* Log */}
        <div className="flex flex-col p-4 font-mono text-[11.5px] leading-[1.7]">
          <div className="mb-2 flex items-center justify-between text-subtle">
            <span className="truncate">{scenarios[scenarioIdx].name}</span>
            <span className="tabular-nums">{total}ms</span>
          </div>
          {/* Reserve all five log rows so the card never resizes as the trace restarts. */}
          <ul className="grid min-h-[calc(5*1.7em+4*0.125rem)] content-start gap-0.5" aria-live="polite">
            <AnimatePresence initial={false}>
              {steps.slice(0, step + 1).map((s, i) => (
                <motion.li
                  key={`${scenarioIdx}-${i}`}
                  initial={reduce ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="flex gap-2"
                >
                  <span className="w-[3.2ch] shrink-0 text-right tabular-nums text-subtle">{s.ms}</span>
                  <span style={{ color: nodes[nodeIndex(s.at)].color }} className="shrink-0">
                    {s.at.slice(0, 3)}
                  </span>
                  <span className="min-w-0 truncate text-muted">{s.log}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="mt-auto pt-3 text-[11px] text-subtle">Simulated trace · patterns from CollabSphere &amp; FinSight</p>
        </div>
      </div>
    </div>
  );
}
