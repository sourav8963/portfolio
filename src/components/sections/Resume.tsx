"use client";

import { Download, Eye, FileText, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Reveal } from "../Reveal";

export function Resume() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section id="resume" aria-labelledby="resume-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
      <Reveal className="card grid items-center gap-8 overflow-hidden p-7 md:grid-cols-[auto_1fr_auto] md:p-10">
        <div className="relative hidden h-36 w-28 rotate-[-4deg] rounded-xl border border-line bg-bg p-3 shadow-[var(--shadow)] md:block" aria-hidden="true">
          <div className="h-2.5 w-3/4 rounded bg-fg/80" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded bg-line-strong" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="mt-2 h-1 rounded bg-line-strong" style={{ width: `${92 - ((i * 13) % 35)}%` }} />
          ))}
          <FileText size={14} className="absolute bottom-2.5 right-2.5 text-client" />
        </div>
        <div>
          <h2 id="resume-title" className="text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
            The one-page version.
          </h2>
          <p className="mt-3 max-w-[34.5rem] leading-relaxed text-muted">
            Skills, internship, projects and education on a single page. Updated December 2026.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setOpen(true)} className="btn btn-secondary" aria-haspopup="dialog">
            <Eye size={16} aria-hidden="true" /> Preview
          </button>
          <a href={site.resume} download="Sourav_Kumar_Resume.pdf" className="btn btn-primary">
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
        </div>
      </Reveal>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialogRef.current && setOpen(false)}
        aria-labelledby="resume-dialog-title"
        className="m-auto h-[min(92dvh,1100px)] w-[min(94vw,900px)] max-w-none overflow-hidden rounded-[20px] border border-line bg-raised p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm open:animate-[dialog-in_260ms_var(--ease-out)]"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h3 id="resume-dialog-title" className="text-sm font-medium">
              Sourav_Kumar_Resume.pdf
            </h3>
            <div className="flex items-center gap-2">
              <a href={site.resume} download="Sourav_Kumar_Resume.pdf" className="btn btn-secondary h-8 px-3 text-xs">
                <Download size={13} aria-hidden="true" /> Download
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close preview"
                className="grid size-8 place-items-center rounded-full border border-line text-muted hover:text-fg"
              >
                <X size={15} />
              </button>
            </div>
          </div>
          {open && (
            <object data={`${site.resume}#view=FitH`} type="application/pdf" className="h-full w-full flex-1 bg-white">
              <div className="grid h-full place-items-center p-8 text-center text-sm text-muted">
                <p>
                  Your browser can&apos;t display PDFs inline.{" "}
                  <a href={site.resume} className="text-fg underline" target="_blank" rel="noopener noreferrer">
                    Open the resume
                  </a>{" "}
                  in a new tab instead.
                </p>
              </div>
            </object>
          )}
        </div>
      </dialog>
    </section>
  );
}
