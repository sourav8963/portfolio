# Sourav Kumar — Portfolio

Personal portfolio of **Sourav Kumar**, Full Stack Developer (B.Tech CSE, BIT Mesra). Live at [iamsourav.vercel.app](https://iamsourav.vercel.app).

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **React Hook Form + Zod**, **Lucide** and **Sonner**.

## Features

- Dark/light theme (dark default, no flash), sticky responsive nav with active-section tracking
- Hero with a live, replayable full-stack request trace
- Bento About, grouped Skills, filterable Projects (category + technology)
- Case-study pages per project (`/projects/[slug]`): overview, problem, solution, architecture, features, challenges, results
- Experience timeline + education
- Live GitHub section (profile stats, contribution calendar, recent repos) with loading and error states, cached for 1 hour
- Blog from Markdown files (`/blog`), with categories and reading time
- Resume download + in-page PDF preview
- Contact form: Zod validation, server action, Resend email, honeypot + timing + rate-limit spam protection
- SEO: metadata, JSON-LD, generated OG image and favicon, sitemap, robots, custom 404
- Accessible: keyboard navigation, focus rings, skip link, reduced-motion support

## Editing content

Everything lives in `src/content/` — no database or admin panel needed.

| What | File |
|---|---|
| Name, links, about, availability | `src/content/site.ts` |
| Projects & case studies | `src/content/projects.ts` |
| Skills | `src/content/skills.ts` |
| Experience & education | `src/content/experience.ts` |
| Blog posts | `src/content/blog/*.md` (front-matter: title, description, date, category, tags, `draft: true` to hide) |
| Resume | `public/resume.pdf` |
| Project screenshots | `public/projects/*.png`, then set `image` in `projects.ts` |

## Development

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

### Environment variables

| Name | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | for contact form | Sends contact-form email via [Resend](https://resend.com). Without it the form shows a "please email me" fallback. |
| `CONTACT_TO_EMAIL` | no | Inbox for messages (defaults to the site email) |
| `CONTACT_FROM_EMAIL` | no | Verified Resend sender |
| `GITHUB_TOKEN` | no | Raises GitHub API rate limits (no scopes needed) |
| `NEXT_PUBLIC_SITE_URL` | no | Canonical URL for SEO (defaults to iamsourav.vercel.app) |

Secrets are only read on the server; never prefix them with `NEXT_PUBLIC_`.
