# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: security engineers and SOC teams evaluating an edge firewall and standalone UEFI UKI dataplane they can inspect, verify, and automate.

## Product Purpose

axonwall.com explains what Axonwall is, documents its pure-Go PID 1 firewall and UEFI UKI builder, offers a browser demo of the control plane and release archive, and directs operators to standalone builds, SDKs, Terraform provider, and docs.

## Positioning

The entire firewall is one statically linked pure-Go binary (`CGO_ENABLED=0`) running as PID 1 inside a single Secure-Boot-signed UEFI Unified Kernel Image (`sbsign`) — no shell, no Python, no Node.js, no loadable kernel modules — swapped atomically between A/B slots via `kexec_file_load` with `/api/v1/slot/commit` rollback and driven over a TLS 1.3 OpenAPI 3.1.0 control plane.

## Operating Context

Deployed as an Edge UKI on bare metal or VMs. Optionally managed at fleet scale by the separate EluvixOS hub over outbound WebSocket tunneling (`wss://…/ws/satellite`, `UKI_API_REQUEST`). Programmatically configured via `@axonwall/uki-sdk` (TypeScript + Zod) and the Terraform provider.

## Capabilities and Constraints

- Static Next.js 15 export (`output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`) hosted on GitHub Pages at `axonwall.com`.
- License: GPL-2.0-or-later.
- `scripts/sync-website-release.mjs` updates `src/data/releases.json`, `package.json`, `README.md`, and `public/og-image.svg` (expects a single `>vX.Y.Z</text>` element).
- Real API paths and artifacts include `/openapi.json`, `/api/v1/*`, `/api/v1/slot/commit`, `packaging/edge-uki/build-edge-uki.sh`, `CGO_ENABLED=0`, and `sbsign`.
- Brand split: separate brand from Eluvix; light cross-link only (managed at fleet scale by the EluvixOS hub).
- Build path: comp-first for landing pages; docs and `/demo` are code-first.
- Universal Theme Engine (`src/lib/themes.ts`, `public/schemas/*`, `/docs/themes`) and the `/demo` theme switcher must remain intact as product features, scoped to `/demo`.

## Brand Commitments

- Name: Axonwall (`axonwall.com`, `github.com/axonwall/axonwall`).
- Keep factual copy accurate; no invented customers, testimonials, pricing, or benchmarks.

## Evidence on Hand

- `src/data/releases.json` (current release `v0.30.0`), `src/lib/release.ts`, real API endpoints, interactive `/demo` console, and `docs` submodule (`docs.axonwall.com`).
- No verified customer logos, testimonials, or third-party benchmark numbers exist; future work must not fabricate them.

## Product Principles

1. Prove the minimal attack surface with concrete technical artifacts, not adjectives.
2. Keep standalone Axonwall clearly distinct from the EluvixOS hub and suite.
3. Preserve verifiable, copyable release and build facts (`CGO_ENABLED=0`, checksums, real API paths).
4. Make security engineers trust what is on the disk before asking them to flash it.
