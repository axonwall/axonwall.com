import Link from 'next/link';
import {
  Shield,
  Cpu,
  Lock,
  Terminal,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Binary,
  FileCode,
  RefreshCw,
  Activity,
  Network,
  Layers,
  BookOpen,
  Download,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Logo } from '../components/Logo';
import {
  AxeCornerAccent,
  AxeSectionDivider,
  CrossedAxesMark,
  SingleAxeBullet,
} from '../components/AxeMotif';
import { GITHUB_RELEASE_URL, RELEASE_TAG, RELEASE_VERSION } from '@/lib/release';

const AXONWALL_PILLARS = [
  {
    icon: Shield,
    title: 'Pure-Go PID 1 Firewall Dataplane',
    desc: 'Static CGO_ENABLED=0 Go binary managing netlink nftables, WireGuard, VRRP failover, and DHCP/RA directly—zero Node.js, Python, shell, or loadable kernel modules.',
    badge: 'CGO_ENABLED=0',
    href: '/docs/edge-uki-ngfw',
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
  {
    icon: Cpu,
    title: 'Zero-Shell UEFI UKI Builder',
    desc: 'Build single-file Secure Boot signed EFI Unified Kernel Images (sbsign) with custom binary & companion service bundling via packaging/edge-uki/build-edge-uki.sh.',
    badge: 'UEFI UKI',
    href: '/docs/uki-api-and-custom-binaries',
    accent: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
  },
  {
    icon: RefreshCw,
    title: 'Atomic A/B kexec_file_load',
    desc: 'Stage verified UKI slots, trigger atomic kexec transitions, confirm health over /api/v1/slot/commit, and automatically roll back on failure.',
    badge: 'A/B SLOTS',
    href: '/docs/edge-uki-ngfw',
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    icon: Network,
    title: 'OpenAPI 3.1.0 & Hub Tunneling',
    desc: 'Native TLS 1.3 control plane (/openapi.json, /api/v1/*) plus outbound WebSocket tunneling (UKI_API_REQUEST) for centralized EluvixOS fleet orchestration.',
    badge: 'OpenAPI 3.1',
    href: '/docs/uki-api-and-custom-binaries',
    accent: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
  },
  {
    icon: FileCode,
    title: '@axonwall/uki-sdk & Terraform',
    desc: 'TypeScript + Zod schemas (UkiDesiredConfig, UkiApiPathSchema) and the official Terraform provider for declarative, version-controlled edge firewalls.',
    badge: 'SDK + TF',
    href: '/docs/uki-api-and-custom-binaries',
    accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  },
  {
    icon: Activity,
    title: 'Opt-In eBPF Threat Harvester',
    desc: 'Compile-time opt-in (-tags threat_harvester) Ring-0 telemetry collector streaming threat intel via /api/v1/harvester/drain with zero shell surface.',
    badge: 'eBPF',
    href: '/docs/edge-uki-ngfw',
    accent: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#060a12] axon-brickwall text-slate-100">
      <Navbar />

      <main>
        {/* Split Notice Banner */}
        <div className="border-b border-sky-500/30 bg-sky-950/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-2 text-xs text-sky-200">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>
              Looking for the full Appliance OS, OpenZFS NAS, K3s, KVM/LXC, Vigilante SOC &amp; Sovereign AI?
            </span>
            <a
              href="https://eluvix.com/os"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-300 underline hover:text-white inline-flex items-center gap-1"
            >
              Visit EluvixOS at eluvix.com
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden border-b border-emerald-500/25 axon-brickwall-hero py-20 md:py-28">
          <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-[0.09]">
            <CrossedAxesMark size="hero" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-[#060a12]/80 px-4 py-1.5 text-xs font-mono text-emerald-300 mb-6 backdrop-blur-xs">
              <CrossedAxesMark size="xs" />
              <span>Axonwall {RELEASE_TAG} • Pure-Go Zero-Shell UEFI UKI Firewall</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-[1.08] mb-6">
              Zero-Shell Firewall.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
                Single-File UEFI UKI.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed mb-10">
              <strong className="text-white">Axonwall</strong> is a self-contained, pure-Go (
              <code className="text-emerald-300">CGO_ENABLED=0</code>) PID 1 firewall dataplane and
              Secure Boot UEFI Unified Kernel Image builder. Zero Node.js. Zero Python. Zero shell.
              Zero loadable kernel modules.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/docs/uki-api-and-custom-binaries"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read UKI &amp; API v1 Docs</span>
              </Link>
              <a
                href={GITHUB_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-bold text-slate-200 hover:bg-slate-800 transition"
              >
                <Download className="w-4 h-4" />
                <span>Download {RELEASE_VERSION}</span>
              </a>
              <a
                href="https://eluvix.com/os"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-950/30 px-6 py-3 text-sm font-bold text-sky-300 hover:bg-sky-900/40 transition"
              >
                <span>Explore EluvixOS</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <AxeSectionDivider className="pt-12" />

        {/* 6 Real Pillars */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Built for Zero-Surface Edge Security
            </h2>
            <p className="text-sm text-slate-400">
              Everything needed to compile, verify, and operate deterministic Linux edge firewalls—with no bloated runtime inside the image.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AXONWALL_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#080f1e]/85 backdrop-blur-xs p-6 hover:border-emerald-400/50 transition flex flex-col justify-between"
                >
                  <AxeCornerAccent />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2.5 rounded-xl border ${item.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-slate-700 bg-slate-950/90 text-slate-300">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 group-hover:text-emerald-300 transition">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="relative z-10 mt-4 text-xs font-semibold text-emerald-400 inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <AxeSectionDivider className="pb-4" />

        {/* Quickstart */}
        <section className="py-16 border-y border-emerald-500/20 bg-[#050912]/75">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#080f1e]/85 p-6">
              <AxeCornerAccent />
              <div className="relative z-10 flex items-center gap-2 text-emerald-300 font-mono text-xs mb-3">
                <CrossedAxesMark size="xs" />
                <span>Build &amp; Run Standalone</span>
              </div>
              <pre className="relative z-10 text-[11px] font-mono text-slate-200 bg-slate-950/95 border border-slate-800 rounded-xl p-4 overflow-x-auto leading-relaxed">
{`CGO_ENABLED=0 go test ./...
CGO_ENABLED=0 go test -tags threat_harvester ./...
CGO_ENABLED=0 go build -trimpath -o axonwall .

./axonwall -standalone -api-listen 127.0.0.1:8443`}
              </pre>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#080f1e]/85 p-6">
              <AxeCornerAccent />
              <div className="relative z-10 flex items-center gap-2 text-sky-300 font-mono text-xs mb-3">
                <CrossedAxesMark size="xs" />
                <span>Build Custom UEFI UKI</span>
              </div>
              <pre className="relative z-10 text-[11px] font-mono text-slate-200 bg-slate-950/95 border border-slate-800 rounded-xl p-4 overflow-x-auto leading-relaxed">
{`./packaging/edge-uki/build-edge-uki.sh \\
  --manifest uki-manifest.json \\
  --with-plugin ebpf-threat-harvester`}
              </pre>
            </div>
          </div>
        </section>

        <AxeSectionDivider className="pt-12" />

        {/* Axonwall vs EluvixOS */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Axonwall vs. EluvixOS
            </h2>
            <p className="text-sm text-slate-400">
              After splitting the full appliance OS into <strong>EluvixOS</strong>, each project stays sharply focused on what it does best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group relative overflow-hidden rounded-2xl border border-emerald-500/45 axon-brickwall-subtle p-7 space-y-4">
              <AxeCornerAccent />
              <div className="relative z-10 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <CrossedAxesMark size="sm" />
                  <span>Axonwall (This Repo)</span>
                </h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Edge UKI
                </span>
              </div>
              <ul className="relative z-10 space-y-2.5 text-sm text-slate-300">
                <li className="flex gap-2"><SingleAxeBullet tone="emerald" className="mt-0.5" /><span>Pure-Go static PID 1 firewall binary (<code>nftables</code>, WireGuard, VRRP)</span></li>
                <li className="flex gap-2"><SingleAxeBullet tone="emerald" className="mt-0.5" /><span>Zero-Shell Secure Boot UEFI UKI builder &amp; A/B <code>kexec</code></span></li>
                <li className="flex gap-2"><SingleAxeBullet tone="emerald" className="mt-0.5" /><span>OpenAPI 3.1.0 TLS 1.3 API, <code>@axonwall/uki-sdk</code> &amp; Terraform</span></li>
                <li className="flex gap-2"><SingleAxeBullet tone="emerald" className="mt-0.5" /><span>Zero Node.js, Python, shell, or loadable kernel modules</span></li>
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-500/40 bg-sky-950/15 p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">EluvixOS (eluvix.com)</h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  Full Ecosystem OS
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />5 Modular Core Roles: NGFW, OpenZFS NAS, K3s, KVM/LXC &amp; Vigilante SOC</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />Visual Web Console &amp; centralized Hub fleet manager for Axonwall UKIs</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />Runs <strong>Eluvix</strong> (Personal AI) &amp; <strong>Eluvix Router</strong> natively on K3s</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />OpenLDAP / FreeIPA SSO, ISO/QCOW2 images &amp; <code>apt.eluvix.com</code></li>
              </ul>
              <a
                href="https://eluvix.com/os"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white pt-1"
              >
                Go to eluvix.com/os <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-500/25 axon-brickwall-subtle py-10 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Logo variant="icon" size="sm" showSubtext={false} />
            <span className="text-slate-200 font-semibold">Axonwall</span>
            <span className="text-slate-500">— GPL-2.0-or-later</span>
          </div>
          <div className="flex flex-wrap gap-5">
            <a href="https://github.com/axonwall/axonwall" className="hover:text-white">GitHub</a>
            <a href="https://eluvix.com" className="hover:text-white">Eluvix &amp; EluvixOS</a>
            <a href="https://docs.eluvix.com" className="hover:text-white">Eluvix Docs</a>
            <a href="https://billama.net" className="hover:text-white">Billama</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
