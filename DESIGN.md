# Axonwall Design System (`axonwall.com`)

**World:** Preserved and refreshed incumbent dark-slate/emerald/cyan technical HUD (`seed: none (pinned)` — user overrode Datasheet comps).

Axonwall's site keeps its dark-slate perimeter-defense aesthetic focused on the standalone pure-Go (`CGO_ENABLED=0`) PID 1 firewall binary and Zero-Shell UEFI UKI builder, while cross-linking to `eluvix.com` for the full EluvixOS appliance and AI stack.

## Color Tokens

Source of truth: [`src/app/globals.css`](src/app/globals.css). Runtime theme variables are mapped via Tailwind v4 `@theme inline` so components use `bg-theme-card`, `text-theme-text`, `border-theme-border`, `bg-theme-accent/10`, etc.

| Token | CSS Variable | Hex | Role |
| --- | --- | --- | --- |
| Background | `--theme-bg` / `--background` | `#080c14` | Primary page canvas |
| Card / Surface | `--theme-card` / `--card` | `#0e1526` | Cards, panels, inline code, table headers |
| Border | `--theme-border` / `--border` | `#1e293b` | Hairline structural borders and dividers |
| Text | `--theme-text` / `--foreground` | `#f1f5f9` | Primary headings and body copy |
| Muted Text | `--theme-text-muted` | `#94a3b8` | Secondary copy, captions, metadata |
| Accent (Emerald) | `--theme-accent` / `--primary` | `#10b981` | Primary brand accent, CTAs, radial glow |
| Accent Hover | `--theme-accent-hover` | `#34d399` | Hover accent, links, badge highlights |
| Focus Ring (Cyan) | `--theme-ring` | `#06b6d4` | Global `:focus-visible` outline (`2px solid`, `2px` offset) |
| Selection | `--theme-selection-bg` / `--theme-selection-text` | `#064e3b` / `#a7f3d0` | Text selection highlight |

## Typography

- **UI / body:** `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif`
- **Code / monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace`
- **Headings:** Tight negative tracking (`-0.025em` on `.mdx-content h1`/`h2`).

## Surface, Brickwall & Axes Motif System

Source of truth: [`src/app/globals.css`](src/app/globals.css) and [`src/components/AxeMotif.tsx`](src/components/AxeMotif.tsx).

- **`.axon-brickwall`:** Full-page running-bond 96×48 SVG masonry over `#060a12` with alternating emerald (`#10b981`, `0.19`) and cyan (`#06b6d4`, `0.15`) mortar lines matching `Logo.tsx` and `og-image.svg`.
- **`.axon-brickwall-hero`:** Fortified masonry layered under emerald (`rgba(16,185,129,0.20)`) and cyan (`rgba(6,182,212,0.14)`) radial ambient light for hero sections.
- **`.axon-brickwall-subtle`:** Quieter masonry (`0.10`/`0.08` mortar opacity) for sticky headers, footers, docs chrome, and the Axonwall comparison card.
- **`CrossedAxesMark` (`xs` | `sm` | `md` | `lg` | `hero`):** Twin crossed battle axes derived from `Logo.tsx` (emerald left blade `#34d399`, cyan right blade `#38bdf8`, forged slate hafts).
- **`SingleAxeBullet` (`emerald` | `cyan`):** Compact 16×16 battle axe bullet for Axonwall feature lists.
- **`AxeSectionDivider`:** Emerald→cyan gradient hairline split around a centered `CrossedAxesMark`.
- **`AxeCornerAccent`:** Top-right crossed-axes card watermark (`opacity-[0.08]`, intensifies to `0.26` on hover).
- `.radial-glow`, `.radial-subtle`, `.cyber-grid`, `.cyber-grid-dense`, `.animate-glow`: Legacy ambient/grid utilities retained for compatibility.
- `@media (prefers-reduced-motion: reduce)`: Collapses all animations, transitions, and smooth scrolling.

## Layout & Brand Rules

- **Brand focus:** Pure-Go (`CGO_ENABLED=0`) PID 1 (`/init`) firewall and Zero-Shell UEFI UKI builder (`CONFIG_MODULES=n`).
- **Navbar (`src/components/Navbar.tsx`):** Single `Axonwall` wordmark paired with the compact `Pure-Go UKI` badge (`bg-[var(--theme-accent)]/10 border-[var(--theme-accent)]/20 text-[var(--theme-accent-hover)] font-mono uppercase`), plus sticky `h-16` navigation bar with dropdowns.
- **Footer cross-links (`src/app/page.tsx`):** Lightweight footer linking `Eluvix & EluvixOS` (`https://eluvix.com`) and `Eluvix Docs` (`https://docs.eluvix.com`) alongside `Axonwall — GPL-2.0-or-later`.
- **Theme scoping (`/demo` only):** `ThemeSwitcher` (`src/components/ThemeSwitcher.tsx`) and alternate presets in `src/lib/themes.ts` are strictly scoped to `/demo`. The public site defaults to `axonwall-emerald`.
- **Bootstrap:** `src/app/layout.tsx` includes a pre-paint theme script synced with `BUILTIN_THEMES` in `src/lib/themes.ts` to prevent first-paint flash.
