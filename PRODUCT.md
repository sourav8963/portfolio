# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers and engineering leads screening Sourav Kumar for a full-time, fully remote Software Engineering / Full Stack internship. They arrive from a resume, LinkedIn or GitHub link, usually on a laptop between other candidates, and decide in under a minute whether to read further. Secondary: potential freelance clients and fellow developers.

## Product Purpose

Personal portfolio for Sourav Kumar (B.Tech CSE, BIT Mesra, 2023–2027). It proves full-stack capability with real projects, real code links and live GitHub data, and makes it one click to download the resume or send a message. Success: a recruiter leaves knowing what he builds, with which stack, and how to contact him.

## Positioning

Shows the full stack working rather than listing it: each project is presented with its architecture (client, API, data, realtime layer) and the concrete features he shipped, backed by public repositories and live demos where they exist.

## Capabilities and Constraints

- Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion; deployed on Vercel at iamsourav.vercel.app.
- Content lives in code (`src/content`): projects, skills, experience, blog posts as Markdown. No database or admin dashboard (decided by owner, Dec 2026).
- Contact form sends email server-side through Resend (`RESEND_API_KEY`), with honeypot + timing spam protection; falls back to a mailto link when unconfigured.
- GitHub section fetches live data from the public GitHub API server-side; never fabricate counts.

## Brand Commitments

- Name: Sourav Kumar. Initials mark: SK. Role: Full Stack Developer.
- Dark theme default with working light theme; near-black ground; electric blue / violet / cyan accents; Geist type; bento layouts (owner's brief).
- Hero copy pinned: "Building Digital Experiences That Make an Impact."; contact heading pinned: "Have an idea? Let's build something great together."

## Evidence on Hand

- Resume: `public/resume.pdf` (Dec 2026).
- Experience: Fullstack Developer Intern, Unified Mentor, Apr 2026 – Jun 2026.
- Projects: CollabSphere (private repo), FinSight (github.com/sourav8963/fin-sight, live demo), Multi-Plant Leaf Disease Classification (metrics supplied by owner: 13 classes, 10,979 images, 95.69% test accuracy with EfficientNetB0), plus public repos RentEasy, Cybersecurity Toolkit, TubeFlow, Nox.
- Explicitly excluded by owner: BIT Pass project and the SIH achievement.
- Absent, do not fabricate: internship certificate, years-of-experience figure, testimonials, skill percentages, CollabSphere live demo.

## Product Principles

1. Prove, don't claim: every statement links to code, a demo or the resume.
2. Recruiter-first scanning: role, stack, availability and contact visible in the first viewport.
3. Honest data: live GitHub numbers or a clear error state, never invented figures.
4. Quiet craft: motion and effects support reading, never compete with it.

## Accessibility & Inclusion

WCAG 2.2 AA contrast in both themes, full keyboard navigation with visible focus, `prefers-reduced-motion` respected.
