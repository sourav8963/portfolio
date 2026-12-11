import Image from "next/image";
import { Suspense } from "react";
import { ArrowUpRight, GitFork, RefreshCw, Star } from "lucide-react";
import { getContributions, getGithubData, type ContributionDay } from "@/lib/github";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { GithubIcon } from "../BrandIcons";
import { SectionHeading } from "../Reveal";

const user = site.socials.githubUser;

export function GithubActivity() {
  return (
    <section id="github" aria-labelledby="github-title" className="scroll-mt-24 border-y border-line bg-sunken/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="github-title"
          title="Shipping in public."
          lead="Live from the GitHub API, refreshed hourly. Every number here is real."
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Suspense fallback={<StatsSkeleton />}>
            <Stats />
          </Suspense>
          <Suspense fallback={<CalendarSkeleton />}>
            <Calendar />
          </Suspense>
        </div>
        <Suspense fallback={<ReposSkeleton />}>
          <Repos />
        </Suspense>
      </div>
    </section>
  );
}

function ErrorCard({ what, className }: { what: string; className?: string }) {
  return (
    <div role="status" className={`card flex flex-col items-start gap-3 p-6 ${className ?? ""}`}>
      <RefreshCw size={16} className="text-subtle" aria-hidden="true" />
      <p className="text-sm text-muted">Couldn&apos;t load {what} from GitHub right now. It will retry automatically.</p>
      <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="text-sm text-fg underline underline-offset-4">
        View it on GitHub instead
      </a>
    </div>
  );
}

async function Stats() {
  let data: Awaited<ReturnType<typeof getGithubData>>;
  try {
    data = await getGithubData(user);
  } catch {
    return <ErrorCard what="profile stats" className="lg:col-span-4" />;
  }
  const { profile, stars, languages } = data;
  const top = languages.slice(0, 5);
  const totalLang = top.reduce((s, [, n]) => s + n, 0) || 1;
  const stats = [
    { label: "Public repos", value: profile.public_repos },
    { label: "Stars earned", value: stars },
    { label: "Followers", value: profile.followers },
  ];
  return (
    <div className="card flex min-w-0 flex-col p-6 lg:col-span-4">
      <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
        <Image src={`${profile.avatar_url}&s=96`} alt="" width={44} height={44} className="size-11 rounded-full ring-1 ring-line" />
        <div className="min-w-0">
          <div className="font-semibold tracking-tight">{profile.name ?? profile.login}</div>
          <div className="flex items-center gap-1 font-mono text-xs text-subtle group-hover:text-fg">
            <GithubIcon size={12} /> @{profile.login}
          </div>
        </div>
        <ArrowUpRight size={16} className="ml-auto text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
      <dl className="mt-6 grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-bg p-3">
            <dt className="text-[11px] text-subtle">{s.label}</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
      {top.length > 0 && (
        <div className="mt-6">
          <div className="text-[11px] text-subtle">Languages across own repositories</div>
          <div className="mt-2 flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
            {top.map(([l, n], i) => (
              <span key={l} style={{ width: `${(n / totalLang) * 100}%`, opacity: 1 - i * 0.16 }} className="h-full bg-client" />
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            {top.map(([l, n]) => (
              <li key={l}>
                {l} <span className="font-mono text-subtle">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const levelClass = ["bg-bg", "bg-client/30", "bg-client/55", "bg-client/80", "bg-client"];

async function Calendar() {
  let data: Awaited<ReturnType<typeof getContributions>>;
  try {
    data = await getContributions(user);
  } catch {
    return <ErrorCard what="the contribution calendar" className="lg:col-span-8" />;
  }
  // Group into weeks (columns) starting on Sunday.
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];
  const firstDow = new Date(data.days[0]?.date + "T00:00:00Z").getUTCDay();
  for (let i = 0; i < firstDow; i++) week.push(null);
  data.days.forEach((d) => {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) weeks.push(week);
  const months: { i: number; label: string }[] = [];
  weeks.forEach((w, i) => {
    const d = w.find(Boolean);
    if (!d) return;
    const m = new Date(d.date + "T00:00:00Z").toLocaleString("en", { month: "short", timeZone: "UTC" });
    if (!months.length || months[months.length - 1].label !== m) months.push({ i, label: m });
  });

  return (
    <div className="card flex min-w-0 flex-col p-6 lg:col-span-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold tracking-tight">
          <span className="font-mono tabular-nums">{data.total}</span> contributions in the last year
        </h3>
        <span className="flex items-center gap-1.5 text-[11px] text-subtle" aria-hidden="true">
          Less
          {levelClass.map((c) => (
            <span key={c} className={`size-2.5 rounded-[3px] ring-1 ring-line ${c}`} />
          ))}
          More
        </span>
      </div>
      <div className="mt-5 overflow-x-auto pb-1">
        <div className="w-max">
          <div className="relative mb-1.5 h-4 font-mono text-[10px] text-subtle" aria-hidden="true">
            {months.map((m) => (
              <span key={`${m.label}-${m.i}`} className="absolute" style={{ left: m.i * 13 }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]" role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
            {weeks.map((w, wi) => (
              <div key={wi} className="grid gap-[3px]">
                {Array.from({ length: 7 }).map((_, di) => {
                  const d = w[di];
                  return (
                    <span
                      key={di}
                      title={d ? `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}` : undefined}
                      className={`size-2.5 rounded-[3px] ring-1 ring-line ${d ? levelClass[d.level] : "opacity-0"}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-auto pt-4 text-[11px] text-subtle">Public contributions only.</p>
    </div>
  );
}

async function Repos() {
  let repos: Awaited<ReturnType<typeof getGithubData>>["repos"];
  try {
    repos = (await getGithubData(user)).repos;
  } catch {
    return <ErrorCard what="repositories" className="mt-4" />;
  }
  const pick = repos.filter((r) => r.name !== user).slice(0, 6);
  return (
    <div className="mt-4">
      <div className="mb-4 mt-10 flex items-baseline justify-between">
        <h3 className="text-sm font-medium text-subtle">Recently pushed repositories</h3>
        <a href={`${site.socials.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center text-sm text-muted hover:text-fg">
          All repositories →
        </a>
      </div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pick.map((r) => (
          <li key={r.name}>
            <a
              href={r.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full flex-col p-5 transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-line-strong"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-[13.5px] font-medium">{r.name}</span>
                <ArrowUpRight size={15} className="shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{r.description ?? projects.find((p) => p.repo?.toLowerCase() === r.html_url.toLowerCase())?.tagline ?? "No description provided."}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs text-subtle">
                {r.language && <span>{r.language}</span>}
                <span className="flex items-center gap-1 tabular-nums">
                  <Star size={12} aria-hidden="true" /> {r.stargazers_count}
                  <span className="sr-only">stars</span>
                </span>
                <span className="flex items-center gap-1 tabular-nums">
                  <GitFork size={12} aria-hidden="true" /> {r.forks_count}
                  <span className="sr-only">forks</span>
                </span>
                <span className="ml-auto font-mono">{new Date(r.pushed_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="card p-6 lg:col-span-4" aria-busy="true" aria-label="Loading GitHub stats">
      <div className="flex items-center gap-3">
        <div className="skeleton size-11 rounded-full" />
        <div className="grid gap-2">
          <div className="skeleton h-4 w-28" />
          <div className="skeleton h-3 w-20" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-16" />
        ))}
      </div>
    </div>
  );
}
function CalendarSkeleton() {
  return (
    <div className="card p-6 lg:col-span-8" aria-busy="true" aria-label="Loading contributions">
      <div className="skeleton h-5 w-64" />
      <div className="skeleton mt-6 h-28 w-full" />
    </div>
  );
}
function ReposSkeleton() {
  return (
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading repositories">
      {[0, 1, 2].map((i) => (
        <div key={i} className="skeleton h-36 rounded-[20px]" />
      ))}
    </div>
  );
}
