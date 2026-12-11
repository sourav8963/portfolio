import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectCover, layerVar } from "@/components/ProjectCover";
import { Reveal } from "@/components/Reveal";
import { TechIcon } from "@/components/TechIcon";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} — ${p.tagline}`, description: p.description, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pb-24 pt-28 md:pt-36">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={15} aria-hidden="true" /> All projects
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-subtle">
            <span>{p.category}</span>
            {p.period && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs">{p.period}</span>
              </>
            )}
          </div>
          <h1 className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.04em]">{p.title}</h1>
          <p className="mt-3 text-lg text-muted">{p.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <GithubIcon size={16} /> View code
              </a>
            ) : p.repoPrivate ? (
              <span className="chip min-h-11 rounded-[22px] px-4 text-sm">
                <Lock size={14} aria-hidden="true" /> Private repository · walkthrough on request
              </span>
            ) : null}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <ExternalLink size={16} aria-hidden="true" /> Live demo
              </a>
            )}
          </div>
        </header>

        {(p.image || p.highlights) && (
          <Reveal className="card mt-12 overflow-hidden">
            <ProjectCover project={p} priority className={p.image ? "aspect-[16/8.5] w-full" : "w-full"} />
          </Reveal>
        )}

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_17rem]">
          <div className="min-w-0 space-y-14">
            {p.overview && (
              <Block title="Overview">
                <p>{p.overview}</p>
              </Block>
            )}
            {(p.problem || p.solution) && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {p.problem && (
                  <div className="card p-6">
                    <h2 className="text-sm font-medium text-subtle">The problem</h2>
                    <p className="mt-3 leading-relaxed text-muted">{p.problem}</p>
                  </div>
                )}
                {p.solution && (
                  <div className="card p-6">
                    <h2 className="text-sm font-medium text-subtle">The solution</h2>
                    <p className="mt-3 leading-relaxed text-muted">{p.solution}</p>
                  </div>
                )}
              </div>
            )}

            {p.architecture && (
              <Block title="Architecture">
                <ol className="relative grid gap-3">
                  <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-line-strong" />
                  {p.architecture.map((n) => (
                    <li key={n.label} className="card relative flex items-center gap-4 p-4">
                      <span className="relative z-10 grid size-[15px] shrink-0 place-items-center rounded-full bg-raised ring-1 ring-line-strong">
                        <span className="size-[7px] rounded-full" style={{ background: layerVar[n.layer] }} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-medium">{n.label}</div>
                        <div className="font-mono text-xs text-subtle">{n.detail}</div>
                      </div>
                      <span className="ml-auto hidden font-mono text-[11px] uppercase tracking-wider sm:block" style={{ color: layerVar[n.layer] }}>
                        {n.layer}
                      </span>
                    </li>
                  ))}
                </ol>
              </Block>
            )}

            <Block title="Features">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-xl border border-line bg-raised p-4 text-[15px] leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-client" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </Block>

            {p.challenges && (
              <Block title="Challenges & implementation">
                <div className="grid gap-6">
                  {p.challenges.map((c) => (
                    <div key={c.title}>
                      <h3 className="font-semibold tracking-tight text-fg">{c.title}</h3>
                      <p className="mt-2 leading-relaxed">{c.body}</p>
                    </div>
                  ))}
                </div>
              </Block>
            )}

            {(p.highlights || p.outcomes) && (
              <Block title="Results">
                {p.highlights && (
                  <dl className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,5.5rem),1fr))] gap-3">
                    {p.highlights.map((h) => (
                      <div key={h.label} className="card p-4">
                        <dd className="font-mono text-2xl font-semibold tabular-nums tracking-tight">{h.value}</dd>
                        <dt className="mt-1 text-xs text-subtle">{h.label}</dt>
                      </div>
                    ))}
                  </dl>
                )}
                {p.outcomes && (
                  <ul className="grid gap-2">
                    {p.outcomes.map((o) => (
                      <li key={o} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-subtle" />
                        {o}
                      </li>
                    ))}
                  </ul>
                )}
              </Block>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-sm font-medium text-subtle">Tech stack</h2>
            <ul className="mt-4 grid gap-2">
              {p.stack.map((s) => (
                <li key={s} className="flex items-center gap-2.5 rounded-xl border border-line bg-raised px-3 py-2 text-sm">
                  <TechIcon name={s} size={14} className="text-muted" />
                  {s}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="card group mt-20 flex items-center justify-between gap-4 p-6 transition-colors hover:border-line-strong md:p-8"
        >
          <div>
            <div className="text-sm text-subtle">Next project</div>
            <div className="mt-1 text-xl font-semibold tracking-tight">{next.title}</div>
          </div>
          <ArrowRight size={20} className="text-muted transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-[-0.025em]">{title}</h2>
      <div className="mt-5 text-[1.0625rem] leading-relaxed text-muted">{children}</div>
    </section>
  );
}
