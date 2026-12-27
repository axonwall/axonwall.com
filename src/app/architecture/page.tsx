import React from 'react';
import Link from 'next/link';
import {
  Shield,
  Cpu,
  Layers,
  ArrowRightLeft,
  Activity,
  FileCode,
  Terminal,
  GitBranch,
  ArrowRight,
  KeyRound,
  Bug,
  Database,
  Bot,
  Boxes,
  ShieldAlert,
  HardDrive,
  Binary,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { CrossedAxesMark } from '../../components/AxeMotif';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: `Axonwall Architecture | ${RELEASE_TAG} System Design & Ring-0 Blueprint`,
  description:
    `Detailed architectural blueprint of Axonwall ${RELEASE_TAG}: Lean Router/NGFW Core with 5 modular Core Roles & 59 opt-in Extension Plugins (64 total, 5 Curated Starter Packs & Air-Gapped Plugin Cache), 14 bidirectional /etc/axonwall/*.yaml files, Linux 6.12 LTS nftables & XDP data plane, NetFlow/IPFIX/sFlow Collector Studio, Topology Studio & NetBox/LibreNMS Triad, CO-RE BPF-LSM Ring-0 exploit guard, Blackbox eBPF Threat-LLM Harvester, 25-check Custom Hardened Kernels, ZFSBootMenu v3.1.0, Btrfs + Snapper Root & A/B Dual-Root boot, Coroot eBPF APM, Browser K9s, on-demand ai-copilot, offline docs-portal, and isolated MCP tactical leases.`,
};

const YAML_DOMAINS = [
  { file: 'system.yaml', scope: 'Hostname, 5 core roles, plugins, AI copilot, Eluvix, Coroot eBPF APM, SNMP, UPS & ACME' },
  { file: 'interfaces.yaml', scope: 'NIC bindings, 802.1Q/802.1ad VLANs, bridges, LACP bonds, CARP/VRRP VIPs & VRFs' },
  { file: 'firewall.yaml', scope: 'Aliases, stateful nftables rules, SNAT/DNAT/Hairpin/1:1 BINAT/NPTv6 & CAKE/FQ-CoDel QoS' },
  { file: 'routing.yaml', scope: 'Gateways, Multi-WAN failover/ECMP groups, static routes & FRR (BGP/OSPF/BFD)' },
  { file: 'services.yaml', scope: 'Kea DHCPv4/v6 IA_PD + radvd SLAAC, Unbound RPZ, mDNS, UPnP/NAT-PMP, HAProxy, RADIUS, NetBox & LibreNMS' },
  { file: 'vpn.yaml', scope: 'WireGuard, Rosenpass Dual-KEM (McEliece + ML-KEM-512), strongSwan IPsec, OpenVPN DCO & Headscale' },
  { file: 'security.yaml', scope: 'Suricata 7+, CrowdSec, GeoIP, Zero-Trust IAP, OIDC/LDAP SSO, 5-Hook BPF-LSM, BPF_TOKEN & Blackbox Threat Harvester (threatHarvester)' },
  { file: 'ha.yaml', scope: '2-Host VRRP + conntrackd + CSR mTLS PKI state sync & Satellite Fleet manager' },
  { file: 'storage.yaml', scope: 'OpenZFS pools + Special NVMe VDEVs, AES-256-GCM, Checkpoints/TRIM, Time Machine, Cloud Sync & S3' },
  { file: 'k3s.yaml', scope: 'Embedded HA K3s, Cilium eBPF CNI + Hubble, Etcd S3 snapshots, UserNS + BPF_TOKEN & OpenEBS CSI' },
  { file: 'virt.yaml', scope: 'KVM/QEMU VMs, VirtioFS, Linked Clones, Live Migrate, Libvirt XML, LXC + BPF_TOKEN, VFIO & Edge UKI' },
  { file: 'vigilante.yaml', scope: 'Autonomous SOAR containment, honeynet deception mesh, PCAP forensics & 12 SOC packages' },
  { file: 'topology.yaml', scope: 'Topology Studio @xyflow/react multi-host fabric, physical/VLAN links, lldpd, health probes & peers' },
  { file: 'netflow.yaml', scope: 'NetFlow v5/v9, IPFIX (UDP/TCP/TLS 1.3 mTLS) & sFlow v5 collector, eBPF self-exporter, MMDB GeoIP, ClickHouse & baselines' },
];

export default function StandaloneArchitecturePage() {
  return (
    <div className="min-h-screen bg-[#060a12] axon-brickwall text-[var(--theme-text)] selection:bg-[var(--theme-selection-bg)] selection:text-[var(--theme-selection-text)]">
      {/* Navigation */}
      <Navbar />

      {/* Main Architecture Content */}
      <main className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 axon-brickwall-hero px-6 py-12 text-center space-y-5">
          <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-[0.08]">
            <CrossedAxesMark size="hero" />
          </div>
          <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#060a12]/80 border border-emerald-500/35 text-[var(--theme-accent-hover)] text-xs font-semibold">
            <CrossedAxesMark size="xs" />
            <span>System Blueprint &amp; Technical Specification • {RELEASE_TAG}</span>
          </div>
          <h1 className="relative z-10 text-4xl sm:text-6xl font-extrabold text-[var(--theme-text)] tracking-tight max-w-4xl mx-auto leading-tight">
            The Linux-Native{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--theme-accent-hover)] via-teal-300 to-sky-400">
              Hyper-Converged Security Engine
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--theme-text-muted)] max-w-3xl mx-auto leading-relaxed">
            Axonwall {RELEASE_TAG} unifies a Lean Router/NGFW Core (5 modular Core Roles &amp; 59 opt-in Extension Plugins = 64 manifests, 5 Curated Starter Packs &amp; Air-Gapped Plugin Cache), 14 bidirectional{' '}
            <code className="text-[var(--theme-text)] font-mono">/etc/axonwall/*.yaml</code> files, lockless Linux 6.12 LTS
            nftables + Dual-Stack VLAN/LPM CIDR/SYN-Flood XDP packet processing, NetFlow/IPFIX/sFlow Analytics Studio, Custom Hardened Kernels, 5-hook CO-RE BPF-LSM &amp; Linux 6.9+{' '}
            <code className="text-[var(--theme-text)] font-mono">BPF_TOKEN_CREATE</code> mediation, pure UEFI ZFSBootMenu v3.1.0 &amp; in-kernel <strong className="text-cyan-300">Btrfs + Snapper Root</strong>,
            and a guardrailed 25-tool MCP AI control plane.
          </p>
        </div>

        {/* System Diagram */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] space-y-6">
          <h2 className="text-xl font-bold text-[var(--theme-text)] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[var(--theme-accent-hover)]" /> Control Plane, Ring-0 &amp; Converged Data Plane
          </h2>
          <pre tabIndex={0} role="region" aria-label="Architecture diagram, scrollable" className="p-5 sm:p-6 rounded-xl bg-[var(--theme-bg)]/60 border border-[var(--theme-border)]/80 text-[var(--theme-accent-hover)] font-mono text-[11px] sm:text-xs overflow-x-auto leading-relaxed">
{` ┌───────────────────────────────────────────────────────────────────────────────────┐
 │  Next.js Console (:2966 TLS) • Neovim TUI (axonwall-config) • Terraform Provider  │
 │  OpenLDAP Multi-Provider syncrepl • OIDC/SAML SSO • 16-Scope / 25-Tool MCP Server │
 └─────────────────────────────────────────┬─────────────────────────────────────────┘
                                           │ Bidirectional 14x /etc/axonwall/*.yaml
                                           │ + Etckeeper /etc Git + Zod Schema Lock
                                           ▼
 ┌───────────────────────────────────────────────────────────────────────────────────┐
 │              Controller (TypeScript) & Privileged Go Daemon (axonwalld)           │
 │       60s Commit-Confirm Watchdog • CSR mTLS HA Engine • Operator-CA Vault        │
 └──────┬──────────────────────────┬──────────────────────────┬──────────────────────┘
        ▼                          ▼                          ▼
 ┌──────────────────────┐  ┌────────────────────────┐  ┌─────────────────────────────┐
 │ Linux 6.12 Dataplane │  │ Ring-0 BPF & Flow AI   │  │ 5 Modular Converged Roles   │
 │ • Dual-Stack VLAN XDP│  │ • 5-Hook CO-RE BPF-LSM │  │ • core-firewall (NGFW/FRR)  │
 │ • table inet axonwall│  │   + BPF_TOKEN (6.9+)   │  │ • core-nas (ZFS+ARC/ZIL+S3) │
 │ • table inet         │  │   (CVE-2026-31431 /    │  │ • core-k3s (UserNS+OpenEBS) │
 │   axonwall_mcp (TTL) │  │    io_uring / UserNS)  │  │ • core-virt (KVM/LXC/VFIO)  │
 │ • Rosenpass ML-KEM   │  │ • Coroot & NetFlow/IPFIX│ │ • core-vigilante (SOAR/SOC) │
 │ • Keepalived + FTFW  │  │ • Suricata 7+ & 8 AVs  │  │ • ZFSBootMenu v3.1.0 & A/B  │
 │ • Topology Studio    │  │ • Blackbox Threat-LLM  │  │   (.axonwall-dev rootless)  │
 └──────────────────────┘  └────────────────────────┘  └─────────────────────────────┘`}
          </pre>
        </section>

        {/* 14 Declarative /etc/axonwall/*.yaml Files */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[var(--theme-accent-hover)] uppercase tracking-wider">
                Single Source of Truth
              </span>
              <h2 className="text-2xl font-bold text-[var(--theme-text)] mt-1">
                14 Bidirectional <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/*.yaml</code> Domains
              </h2>
            </div>
            <Link
              href="/docs/gitops-audit"
              className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
            >
              GitOps, Etckeeper &amp; YAML Docs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
            Every edit made in the Web Console, Neovim Super Configurator (<code className="text-[var(--theme-text)] font-mono">axonwall-config</code>),
            Terraform provider, or <code className="text-[var(--theme-text)] font-mono">vim /etc/axonwall/*.yaml</code> compiles
            through the same Zod DesiredState schema validator, stages under the 60-second Commit-Confirm watchdog, and
            versions <code className="text-[var(--theme-text)] font-mono">/etc</code> via Etckeeper Git.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {YAML_DOMAINS.map((d) => (
              <div key={d.file} className="p-4 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] space-y-1.5">
                <div className="font-mono font-bold text-[var(--theme-accent-hover)]">/etc/axonwall/{d.file}</div>
                <p className="text-[var(--theme-text-muted)] text-[11px] leading-relaxed">{d.scope}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Architectural Pillars Grid */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[var(--theme-text)] text-center">Core Architectural Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Cpu className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>Dual-Stack QinQ VLAN XDP &amp; Multi-Core nftables</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Pre-conntrack eBPF/XDP peels 2-layer <code className="text-[var(--theme-text)]">802.1Q/802.1ad</code> VLANs,
                tracks IPv4/IPv6 flows in <code className="text-[var(--theme-text)]">BPF_MAP_TYPE_LRU_HASH</code> maps, and
                executes monotonic TTL <code className="text-[var(--theme-text)]">XDP_DROP</code> bans while Netfilter flowtables
                forward stateful traffic locklessly inside <code className="text-[var(--theme-text)]">table inet axonwall</code>.
              </p>
              <Link
                href="/docs/architecture"
                className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
              >
                Read data plane deep dive <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-[var(--theme-accent)]/30 space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Bug className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>5-Hook CO-RE BPF-LSM &amp; Linux 6.9+ BPF_TOKEN Mediator</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Five CO-RE BPF-LSM hooks (<code className="text-[var(--theme-text)]">lsm/socket_bind</code>,{' '}
                <code className="text-[var(--theme-text)]">lsm/bpf</code>, <code className="text-[var(--theme-text)]">lsm/uring_sqpoll</code>,{' '}
                <code className="text-[var(--theme-text)]">lsm/bpf_token_create</code>,{' '}
                <code className="text-[var(--theme-text)]">lsm/bpf_token_cmd</code>) block Copy Fail CVE-2026-31431, syscall-less{' '}
                <code className="text-[var(--theme-text)]">io_uring</code> implants, and cross-tenant UserNS{' '}
                <code className="text-[var(--theme-text)]">bpf_probe_read_kernel()</code> escapes while delegating safe networking
                eBPF to rootless K3s &amp; LXC containers.
              </p>
              <Link
                href="/docs/ghost-in-the-ring-rootkits"
                className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
              >
                Ring-0 BPF-LSM &amp; Rootkit guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-purple-500/30 space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Bot className="w-5 h-5 text-purple-400" />
                <span>Guardrailed 25-Tool MCP AI Across All 5 Duties</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                <code className="text-[var(--theme-text)]">axonwall-mcp</code> (disabled by default via hard kill switch) exposes{' '}
                <strong className="text-[var(--theme-text)]">16 capability scopes, 16 read-only resources, and 25 guardrailed tools</strong>{' '}
                spanning Firewall (<code className="text-[var(--theme-text)]">table inet axonwall_mcp</code> TTL leases), Ring-0
                eBPF/<code className="text-[var(--theme-text)]">BPF_TOKEN</code>, KVM/Libvirt, K3s Etcd, OpenZFS NAS &amp; 9-vendor import.
              </p>
              <Link
                href="/docs/mcp-ai-control"
                className="text-xs text-purple-400 hover:text-purple-300 font-semibold inline-flex items-center gap-1"
              >
                MCP Security AI architecture <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-sky-500/30 space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <HardDrive className="w-5 h-5 text-sky-400" />
                <span>ZFSBootMenu, Btrfs + Snapper, A/B &amp; Edge UKI</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Choose pure UEFI ZFSBootMenu v3.1.0 (<code className="text-[var(--theme-text)]">axonwallctl zbm</code>), in-kernel Btrfs + Snapper Root (<code className="text-[var(--theme-text)]">@</code>/<code className="text-[var(--theme-text)]">@snapshots</code> + native RAID-1 + GRUB2 snapshot menu), mdadm RAID-1 A/B Dual-Root (<code className="text-[var(--theme-text)]">axon_root_a/b</code>) with LUKS2 TPM 2.0 PCR <code className="text-[var(--theme-text)]">0+2+7</code>,
                or the 7.1 MB stateless Edge UKI (<code className="text-[var(--theme-text)]">axonwall-satellite</code> PID 1).
              </p>
              <Link
                href="/docs/installer-raid-zfs"
                className="text-xs text-sky-400 hover:text-sky-300 font-semibold inline-flex items-center gap-1"
              >
                Boot &amp; Storage architectures <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <KeyRound className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>Post-Quantum Rosenpass Dual-KEM VPN</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Pairs Classic McEliece 460896 (code-based KEM) + ML-KEM-512 / Kyber-512 (lattice-based KEM) with
                in-kernel Linux WireGuard, rotating 256-bit Pre-Shared Keys every 120 seconds against
                Harvest-Now-Decrypt-Later quantum adversaries with zero data-plane overhead.
              </p>
              <Link
                href="/docs/post-quantum-rosenpass"
                className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
              >
                Post-Quantum VPN architecture <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <ArrowRightLeft className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>2-Host Full-Stack HA &amp; OpenLDAP Federation</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Active/passive clustering with Keepalived VRRP, conntrackd FTFW state sync, CSR-based ECDSA P-256 HA PKI
                mTLS, Operator-CA preservation, Chrony symmetric NTP, OpenLDAP <code className="text-[var(--theme-text)]">syncrepl</code>{' '}
                (federating K3s, VOW, Vigilante, Eluvix &amp; RADIUS), 2-node HA K3s + OpenEBS, and ZFS Send/Recv.
                Identity/DNS/mail capability program (merged to main after {RELEASE_TAG}): FreeIPA enterprise
                super mode in K3s (3-node definition, 2-node explicitly degraded; runtime spike-gated on
                K3s v1.32.3 vs the 1.33 user-namespace gate, migration unverified), BIND9 dns-authority +
                Unbound resolver + Kea DDNS, mail-gateway submission/DKIM/relay with no mailboxes as the edge
                MX filter, mkcert quick certs (name-unconstrained root, no revocation), real-subdomain /
                home.arpa naming (never .local for new identity), and RADIUS EAP-TTLS/PAP + EAP-TLS with no
                MS-CHAPv2. No lightweight Kerberos, no shipped VOIP, enterprise mail scaffold only.
              </p>
              <Link
                href="/docs/high-availability#two-host-setup"
                className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
              >
                2-Host Setup Walkthrough <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Activity className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>Coroot eBPF APM, NetFlow/IPFIX Studio &amp; OpenZFS Telemetry</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Kernel tracepoints, optional TLS uprobes, and 99 Hz FlameGraphs inspect L7 HTTP, gRPC, SQL, Redis, and
                Kafka flows alongside NetFlow v5/v9, IPFIX (TLS 1.3 mTLS), sFlow v5 &amp; dual-stack eBPF flow analytics,{' '}
                <code className="text-[var(--theme-text)]">/proc/spl/kstat/zfs</code> ARC/L2ARC/ZIL storage metrics, and automated RCA checks.
              </p>
              <Link
                href="/docs/observability#netflow-collector"
                className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
              >
                eBPF, NetFlow Studio &amp; Observability docs <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Boxes className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>5 Modular Core Roles: NAS, K3s, KVM &amp; Vigilante SOC</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Scale from <code className="text-[var(--theme-text)]">core-firewall</code> alone to converged{' '}
                <code className="text-[var(--theme-text)]">core-nas</code> (OpenZFS + SeaweedFS S3),{' '}
                <code className="text-[var(--theme-text)]">core-k3s</code> (OpenEBS + VOW),{' '}
                <code className="text-[var(--theme-text)]">core-virt</code> (KVM/LXC/VFIO), and{' '}
                <code className="text-[var(--theme-text)]">core-vigilante</code> (Autonomous SOAR, honeynet &amp; PCAP forensics).
              </p>
              <Link
                href="/docs/modular-architecture"
                className="text-xs text-[var(--theme-accent-hover)] hover:text-[var(--theme-accent-hover)] font-semibold inline-flex items-center gap-1"
              >
                Modular Core Roles guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-xl bg-[var(--theme-card)]/40 border border-cyan-500/30 space-y-3 md:col-span-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Binary className="w-5 h-5 text-cyan-400" />
                <span>Axonwall Blackbox: Opt-In eBPF Threat-LLM Harvester (<code className="text-cyan-300">ebpf-threat-harvester</code>)</span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                Correlates TCX wire sketches &amp; L7 slices with <code className="text-[var(--theme-text)]">sched_process_exec</code>,{' '}
                <code className="text-[var(--theme-text)]">sys_enter_memfd_create</code>, and guarded{' '}
                <code className="text-[var(--theme-text)]">uprobe/SSL_write</code> (with hardcoded control-plane daemon exclusions).
                Applies pre-disk DLP secret masking, prefix-preserving AES-128 Crypto-PAn IPv4/IPv6 anonymization, 45s
                Gold/Silver oracle labeling, OpenZFS <code className="text-[var(--theme-text)]">zstd</code> spooling, and Dual-Track
                SFT/RLVR ChatML JSONL + Apache Parquet 1.0 <code className="text-[var(--theme-text)]">.tar.zst</code> export &amp;
                AWS SigV4 Vault/S3 shipping.
              </p>
              <Link
                href="/docs/threat-harvester"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1"
              >
                Read Blackbox Threat-LLM Harvester architecture <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="p-8 rounded-2xl bg-gradient-to-r from-[var(--theme-accent)]/10 via-slate-900 to-sky-950/40 border border-[var(--theme-accent)]/30 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-[var(--theme-text)]">Ready to deploy Axonwall {RELEASE_TAG}?</h2>
          <p className="text-sm text-[var(--theme-text)] max-w-xl mx-auto">
            Explore all 26 engineering guides, test the interactive Web Console sandbox, or download the RSA-4096 SHA-256 signed
            unified quad-edition ISO (NGFW, Minimal, Vault S3 &amp; K3s-Storage) with Custom Hardened Kernel, ZFSBootMenu &amp; Btrfs + Snapper support.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/docs"
              className="px-6 py-2.5 rounded-xl font-semibold text-xs bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] transition shadow-lg shadow-[var(--theme-accent)]/10"
            >
              Explore All 26 Guides
            </Link>
            <Link
              href="/demo/"
              className="px-6 py-2.5 rounded-xl font-semibold text-xs bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/40 transition"
            >
              Launch Live Demo Sandbox
            </Link>
            <Link
              href="/releases"
              className="px-6 py-2.5 rounded-xl font-semibold text-xs bg-[var(--theme-border)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] border border-[var(--theme-border)] transition"
            >
              Releases &amp; Download ISO ({RELEASE_TAG})
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--theme-border)] py-12 bg-[var(--theme-bg)] text-xs text-[var(--theme-text-muted)] mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/20 flex items-center justify-center text-[var(--theme-accent-hover)]">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-[var(--theme-text)]">Axonwall</span>
            <span>— Sovereign Linux NGFW, OpenZFS NAS, K3s, KVM &amp; Autonomous AI SOC.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-[var(--theme-text)] transition">Home</Link>
            <Link href="/docs" className="hover:text-[var(--theme-text)] transition">Docs</Link>
            <Link href="/releases" className="hover:text-[var(--theme-text)] transition">Releases ({RELEASE_TAG})</Link>
            <a href="https://github.com/axonwall/axonwall" className="hover:text-[var(--theme-text)] transition">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
