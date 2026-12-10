import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[100dvh] place-items-center overflow-hidden px-5 pt-24">
      <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(50%_50%_at_50%_45%,black,transparent)]" />
      <div className="w-full max-w-xl">
        <div className="card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-line-strong" />
            </span>
            <span className="ml-2 font-mono text-[11.5px] text-subtle">trace.live</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.9]" aria-hidden="true">
            <span className="text-subtle">  0 </span><span className="text-client">cli</span> <span className="text-muted">→ GET this-page</span>{"\n"}
            <span className="text-subtle">  2 </span><span className="text-fg">api</span> <span className="text-muted">router.match … no route</span>{"\n"}
            <span className="text-subtle">  3 </span><span className="text-danger">api</span> <span className="text-fg">← 404 Not Found</span>
          </pre>
        </div>
        <h1 className="mt-10 text-[clamp(2.25rem,6vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]">This page doesn&apos;t exist.</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">The link may be old or mistyped. Everything I&apos;ve built is one click away.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" /> Back home
          </Link>
          <Link href="/#projects" className="btn btn-secondary">
            View projects
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn-secondary">
            <Mail size={16} aria-hidden="true" /> Report a broken link
          </a>
        </div>
      </div>
    </section>
  );
}
