# Design system

The portfolio is a running system: a request-trace motif (client → API → realtime → data) runs through the hero console, project covers, case-study architecture lists, the OG image and the 404 page.

## Colour (tokens in `src/app/globals.css`)

| Token | Dark | Light | Job |
|---|---|---|---|
| `--bg` | `#08090b` | `#f7f7f5` | Page ground |
| `--bg-raised` | `#0f1115` | `#ffffff` | Cards |
| `--bg-sunken` | `#0b0c0f` | `#efefec` | Alternating sections, chips, inputs |
| `--fg` / `--fg-muted` / `--fg-subtle` | `#eceef2` / `#a3a9b5` / `#7c8390` | `#0d0f12` / `#4a505a` / `#6b7280` | Text tiers (all ≥ 4.5:1) |
| `--line` / `--line-strong` | white 8% / 15% | ink 9% / 16% | Hairlines |
| `--client` | `#6b97ff` | `#2f5fe0` | Client layer, primary accent |
| `--realtime` | `#a689ff` | `#6d4ae0` | Realtime layer (Socket.io, WebRTC) |
| `--data` | `#4cd9f5` | `#0a8fae` | Data layer |
| `--ml` | `#f0a35e` | `#b4570f` | ML layer |

Each accent owns one layer of the stack. Accents never decorate; they label. Dark theme is the default; the choice persists in `localStorage.theme`.

## Type

Geist Sans for all text, Geist Mono only for trace logs, code, dates and numbers. Display: `clamp(2.6rem, 5.4vw, 4.4rem)`, tracking −0.042em. Section titles: `clamp(1.9rem, 3.4vw, 2.75rem)`, −0.035em. Body 17px / 1.65. No eyebrow labels, no gradient text.

## Shape & depth

Cards: 20px radius, 1px `--line` border, 1px inner top highlight, soft offset shadow (`.card`). Pills: 999px (`.btn`, `.chip`). Bento grids on 6 columns. Glass blur only on the scrolled nav.

## Motion

Easing `--ease-out: cubic-bezier(0.23,1,0.32,1)`. One authored moment: the hero entrance (non-uniform stagger) and the looping request trace. Sections rise 14px + fade once on scroll. Buttons scale 0.97 on press. Filters use a shared-layout pill. Everything collapses to opacity-only under `prefers-reduced-motion`.

## Components

`TraceConsole`, `ProjectCover` (real screenshot or authored architecture cover), `Reveal`/`SectionHeading`, `TechIcon` (simple-icons + lucide fallbacks), `.btn-primary`/`.btn-secondary`, `.chip`, `.prose-article`.
