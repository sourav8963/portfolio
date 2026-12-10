# Surface brief: home (/) + project pages

Scope: single-page portfolio home, /projects/[slug], /blog. Mode: Experience (portfolio) with Read pages (blog, case studies).
Audience/job: see PRODUCT.md. Proof: real repos, live demo screenshots, resume PDF, live GitHub API.

## Direction contract

THESIS: The portfolio is a running system. A request-trace motif (client -> API -> data -> realtime) carries the hero and every case study, refusing the category default of avatar + floating icon cloud + skill bars.

OWN-WORLD: Near-black ground #08090B, raised surfaces #0F1115, hairline borders at 8% white with a 1px inner top highlight. Accents each own one layer of the stack: electric blue #5B8CFF = client and actions, violet #9B7BFF = realtime, cyan #3DD6F5 = data. Geist Sans for all text; Geist Mono only for trace logs, code and numbers. 20px card radius, bento grid. Light theme: #F7F7F5 ground, same accent roles darkened for contrast.

STORY: Visitor learns role + stack + availability in one glance, sees the stack working in the trace, opens a project case study, downloads the resume or sends a message.

FIRST VIEWPORT: 12-col. Left 7: availability pill, H1 at clamp(2.6rem,5.2vw,4.25rem), one-paragraph intro, CTAs View projects (primary) + Download resume (secondary), GitHub/LinkedIn/Email icon row. Right 5: Trace console card: four stack nodes connected by a path, a packet travels the path while mono log lines print; tech badges dock beside their node. Replays on "Send request".

FORM: Bento + live trace console. seed: none (pinned) "Bento grid layouts ... Linear.app, Vercel, Raycast ... Dark mode as the default ... Electric blue, violet, or subtle cyan".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
