# axonwall.com — Official Public Website & Interactive Console Sandbox (`v0.30.0`)

This directory contains the statically exported Next.js 15 website, interactive browser console sandbox, theme schema registry, and public technical documentation for **[Axonwall](https://axonwall.com)** — the Sovereign Linux Next-Generation Firewall (`core-firewall`), OpenZFS + Garage/SeaweedFS S3 Vault NAS (`core-nas`), K3s Edge Cloud (`core-k3s`), KVM/LXC Hypervisor (`core-virt`), and Vigilante Autonomous AI SOC (`core-vigilante`).

Includes the **Lean Router/NGFW Core Architecture** (**5 Core Roles + 55 Opt-In Extension Plugins = 60 manifests**, **5 Curated Starter Packs**, on-demand `ai-copilot`, RSA-4096 verified offline `docs-portal`, and Air-Gapped Offline Plugin Cache), **Edge-to-Central-Analytics Telemetry Offload** (`observability.offload`, Prometheus Remote-Write, VictoriaLogs NFLOG/journald, IPFIX PEN 62999, `axw_svc_*` service tokens, `axonwalld --mode=collector`, and `axonwall-analytics` K3s Helm stack), **Hardened WAN Headscale Invites & Stateful `nftables` Port Knocking**, **Enterprise NetFlow / IPFIX / sFlow Collector & Analytics Studio** (`netflow-collector`, `netflow.yaml`), **Interactive Topology Studio + NetBox v4 & LibreNMS Triad** (`topology-studio`, `netbox`, `librenms`, `topology.yaml`), interactive Custom Kernel Studio demo (`25-check` audit + `/proc/config.gz` fallback), **Btrfs + Snapper Root** (`installMode: "btrfs"`) & Quad-Edition Unified ISO (`axonwall`, `minimal`, `vault`, `k3s-storage`) documentation, **Expanded Live eBPF Visualizations & Kernel BPF Inventory**, **Browser K9s Live Explorer & Full-Suite K3s Telemetry Visualizations**, Axonwall Blackbox eBPF Threat-LLM Harvester guide (`docs/threat-harvester`), Custom Hardened Kernels guide (`docs/custom-kernel`), and `v0.30.0` release portal & changelog. Capability program merged to main after v0.19.4 (not in that release): FreeIPA enterprise identity/super mode in K3s (3-node definition, 2-node degraded, runtime spike-gated, migration unverified), `dns-authority` BIND9 + Unbound + Kea DDNS, `mail-gateway` 1.1.0 submission/DKIM/relay with no mailboxes as edge MX filter, `quick-certs` mkcert (name-unconstrained root, no revocation), real-subdomain/`home.arpa` naming (never `.local` for new identity), RADIUS EAP-TTLS/PAP + EAP-TLS (no MS-CHAPv2), no lightweight Kerberos, no shipped VOIP, enterprise mail scaffold only (engine unchosen, BillionMail not used). Alpine ISO builds are paused (`BUILD_ALPINE_ISO` off); no Alpine download is offered.

## Tech Stack

- **Framework**: Next.js 15 (App Router) configured with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }` (`next.config.mjs`)
- **Styling**: Tailwind CSS + CSS Custom Properties powered by the 22-palette **Universal Theme Engine** (`src/lib/themes.ts`)
- **Icons**: `lucide-react`
- **Hosting**: Static export (`./out`) deployed automatically to GitHub Pages (`axonwall.com`) via `.github/workflows/deploy.yml`

## Local Development

```bash
# Install dependencies from axonwall.com/
pnpm install

# Start the local development server on http://localhost:3001
pnpm dev

# Produce a production static export in ./out
pnpm build
```

## Directory Layout

```text
axonwall.com/
├── public/
│   ├── CNAME                        # Custom domain binding (axonwall.com)
│   ├── apple-touch-icon.png         # 180x180 PNG Apple touch icon
│   ├── favicon.png                  # 64x64 raster PNG favicon fallback
│   ├── logo-icon.svg                # Brand neural shield SVG icon
│   ├── og-image.png                 # 1200x630 raster OpenGraph / Twitter social card
│   ├── og-image.svg                 # 1200x630 vector OpenGraph / Twitter card source
│   ├── robots.txt                   # Search engine crawler policy
│   └── schemas/
│       ├── theme.json               # JSON Schema for single AxonwallTheme files
│       └── theme-manifest.json      # JSON Schema for multi-theme ThemeManifest packs
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Landing page, 5 core roles, TCO calculator & downloads
│   │   ├── architecture/page.tsx    # 4-layer architecture, 14 YAML domains, BPF-LSM & MCP leases
│   │   ├── demo/page.tsx            # Client-only interactive Port 2966 Web Console sandbox
│   │   ├── releases/page.tsx        # v0.30.0 artifacts, verification portal & full changelog
│   │   └── docs/                    # 26 technical documentation guides + DocsSidebar
│   ├── components/
│   │   ├── Navbar.tsx               # Global navigation with dropdown badges & theme switcher
│   │   ├── HeroSecurityHUD.tsx      # Live telemetry & atomic nftables hero preview
│   │   ├── CostSavingsCalculator.tsx# Interactive 1–5 year firewall TCO comparison
│   │   └── demo/                    # Interactive sandbox views (Firewall, Routing/BGP, VPN, BPF-LSM, Git, CLI)
│   └── lib/
│       └── themes.ts                # 22 built-in themes + JSON import/export & GitHub theme loader
└── next.config.mjs                  # Static HTML export configuration
```

## JSON Schemas

Community themes and theme packs reference canonical JSON Schemas served from `public/schemas/`:

- Single theme (`AxonwallTheme`): `https://axonwall.com/schemas/theme.json`
- Theme pack (`ThemeManifest`): `https://axonwall.com/schemas/theme-manifest.json`

## License

Copyright (C) 2026 Axonwall Contributors. Distributed under the **GNU General Public License v2.0 (GPLv2)** — see [LICENSE](./LICENSE) for full terms.
