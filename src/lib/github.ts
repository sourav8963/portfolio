import "server-only";

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
};

export type GithubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const REVALIDATE = 3600; // 1 hour

function headers(): HeadersInit {
  const h: Record<string, string> = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, { headers: headers(), next: { revalidate: REVALIDATE } });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

export async function getGithubData(user: string) {
  const [profile, repos] = await Promise.all([
    gh<GithubUser>(`/users/${user}`),
    gh<Repo[]>(`/users/${user}/repos?per_page=100&sort=pushed`),
  ]);
  const own = repos.filter((r) => !r.fork);
  const stars = own.reduce((s, r) => s + r.stargazers_count, 0);
  const languages = new Map<string, number>();
  own.forEach((r) => r.language && languages.set(r.language, (languages.get(r.language) ?? 0) + 1));
  return {
    profile,
    repos: own,
    stars,
    languages: [...languages.entries()].sort((a, b) => b[1] - a[1]),
  };
}

/**
 * Public contribution calendar for the last year. GitHub has no unauthenticated
 * REST endpoint for this, so we read the open-source mirror at
 * github-contributions-api.jogruber.de (data scraped from the public profile).
 */
export async function getContributions(user: string) {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`Contributions API ${res.status}`);
  const json = (await res.json()) as { total: Record<string, number>; contributions: ContributionDay[] };
  return { total: json.total.lastYear ?? Object.values(json.total)[0] ?? 0, days: json.contributions };
}
