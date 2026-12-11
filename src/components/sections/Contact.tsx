"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, LoaderCircle, Mail, Send } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { sendContact } from "@/app/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import { Reveal } from "../Reveal";
import { cn } from "@/lib/cn";

export function Contact() {
  const [startedAt] = useState(() => Date.now());
  const inFlight = useRef(false);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", company: "", startedAt },
    mode: "onTouched",
  });

  const send = async (values: ContactInput) => {
    setServerError(null);
    const res = await sendContact(values);
    if (res.ok) {
      setSent(true);
      reset(blankForm());
      toast.success("Message sent — I'll reply within a couple of days.", { id: "contact-result" });
      return;
    }
    if (res.fieldErrors) {
      Object.entries(res.fieldErrors).forEach(([k, v]) => v && setError(k as keyof ContactInput, { message: v }));
    }
    setServerError(res.error);
    toast.error(res.error, { id: "contact-result" });
  };

  // A fast double-click must not send twice: ignore submits while one is in flight.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (inFlight.current) {
      e.preventDefault();
      return;
    }
    inFlight.current = true;
    return handleSubmit(send)(e).finally(() => {
      inFlight.current = false;
    });
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-24 overflow-hidden border-t border-line">
      <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 -z-10 rotate-180" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id="contact-title" className="section-title">
            Have an idea? Let&apos;s build something great together.
          </h2>
          <p className="mt-5 max-w-[30.5rem] leading-relaxed text-muted">
            Internship roles, freelance projects, or a question about something I&apos;ve built — my inbox is open. I usually
            reply within a couple of days.
          </p>
          <ul className="mt-8 grid gap-2">
            {[
              { href: `mailto:${site.email}`, label: site.email, icon: <Mail size={16} aria-hidden="true" /> },
              { href: site.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={16} /> },
              { href: site.socials.github, label: "github.com/sourav8963", icon: <GithubIcon size={16} /> },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-muted transition-colors hover:border-line hover:bg-raised hover:text-fg"
                >
                  {l.icon}
                  <span className="text-[15px]">{l.label}</span>
                  <ArrowUpRight size={14} className="ml-auto opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8" aria-describedby={serverError ? "form-error" : undefined}>
            <Field label="Name" error={errors.name?.message} id="name">
              <input id="name" autoComplete="name" {...register("name")} className={inputCls(!!errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
            </Field>
            <Field label="Email" error={errors.email?.message} id="email">
              <input id="email" type="email" autoComplete="email" inputMode="email" {...register("email")} className={inputCls(!!errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            </Field>
            <Field label="Subject" error={errors.subject?.message} id="subject" className="sm:col-span-2">
              <input id="subject" {...register("subject")} className={inputCls(!!errors.subject)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined} />
            </Field>
            <Field label="Message" error={errors.message?.message} id="message" className="sm:col-span-2">
              <textarea id="message" rows={6} {...register("message")} className={cn(inputCls(!!errors.message), "h-auto resize-y py-3")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
            </Field>

            {/* Honeypot: hidden from people and assistive tech */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company</label>
              <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
            </div>
            <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

            <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
              <p aria-live="polite" id="form-error" className={cn("text-sm", serverError ? "text-danger" : sent ? "text-ok" : "text-subtle")}>
                {serverError ?? (sent ? "Thanks — your message is on its way." : "All fields are required.")}
              </p>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary min-w-40 disabled:cursor-wait disabled:opacity-70">
                <span className="grid size-4 place-items-center">
                  {isSubmitting ? (
                    <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                  ) : sent ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Send size={15} aria-hidden="true" />
                  )}
                </span>
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const blankForm = (): ContactInput => ({ name: "", email: "", subject: "", message: "", company: "", startedAt: Date.now() });

const inputCls = (invalid: boolean) =>
  cn(
    "h-11 w-full rounded-xl border bg-bg px-3.5 text-[15px] text-fg outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-subtle",
    "focus:border-accent focus:ring-4 focus:ring-accent/15",
    invalid ? "border-danger/70" : "border-line hover:border-line-strong",
  );

function Field({ label, error, id, className, children }: { label: string; error?: string; id: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-[13px] font-medium text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
