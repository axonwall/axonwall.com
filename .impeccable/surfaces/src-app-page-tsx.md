---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/architecture/page.tsx","src/app/releases/page.tsx"]
---

# Axonwall Landing Surface

- Scope: `src/app/page.tsx`, `src/app/architecture/page.tsx`, `src/app/releases/page.tsx`
- Mode: Persuade
- Audience: Security engineers and SOC teams evaluating a standalone edge firewall UKI.
- Job: Verify minimal attack surface (`CGO_ENABLED=0`, zero shell, zero Python/Node, zero loadable modules), inspect real API endpoints, download `v0.30.0`, or open docs/demo.
- Constraints: GPL-2.0-or-later, static export, preserve `releases.json` & Theme Engine (scoped to `/demo`), light footer cross-link to EluvixOS hub only.

## Direction contract

- THESIS: Preserve and refresh Axonwall's incumbent dark-slate/emerald/cyan technical HUD identity per explicit user override ("stick with largely what you had originally for axonwall.com it looked really good"), sharply differentiating it from Eluvix's Broadcast Teletext magazine world while tightening accessibility, focus states, spacing, and route chrome.
- OWN-WORLD: Deep fortified masonry ground (`#060a12` with `.axon-brickwall` 96×48 running-bond SVG tile in alternating emerald `#10b981` and cyan `#06b6d4` mortar), twin crossed battle axes motif (`AxeMotif.tsx`: `CrossedAxesMark`, `SingleAxeBullet`, `AxeSectionDivider`, `AxeCornerAccent`), translucent slate cards (`#080f1e/85`), crisp emerald (`#10b981` / `#34d399`) and cyan (`#06b6d4` / `#38bdf8`) accents, and the Axonwall shield/twin-axe mark.
- STORY: Security engineer arrives on a calm, authoritative dark perimeter dashboard, immediately verifies pure-Go (`CGO_ENABLED=0`) PID 1 / Secure Boot UEFI UKI (`sbsign`) guarantees, explores Architecture or the interactive `/demo` sandbox, and downloads `v0.30.0`.
- FIRST VIEWPORT: Clean dark header (`Logo`, `Architecture`, `Releases`, `Docs`, `Demo`, `GitHub` — `ThemeSwitcher` removed from site chrome and scoped to `/demo` only). Hero with release badge, headline, concise value copy, primary download & demo actions, and the existing Axonwall hero visual.
- FORM: Incumbent Axonwall identity retained and refreshed (`seed: none (pinned)` — user overrode `seed:7d927142866ca7e5` Datasheet comps).
- FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
