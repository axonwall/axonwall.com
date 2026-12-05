import React from 'react';
import Link from 'next/link';
import {
  Shield,
  Zap,
  ArrowRight,
  Server,
  Layers,
  Cpu,
  ArrowRightLeft,
  FileCode,
  Activity,
  Terminal,
  GitBranch,
  ShieldAlert,
  Download,
  CheckCircle2,
  Lock,
  KeyRound,
  Bug,
  Binary,
  Sparkles,
  Palette,
} from 'lucide-react';
import { Callout } from './components/Callout';
import { CodeBlock } from './components/CodeBlock';
import { RELEASE_TAG, RELEASE_VERSION } from '@/lib/release';

export const metadata = {
  title: 'Axonwall Documentation | Overview & Quickstart',
  description:
    `Comprehensive documentation for Axonwall ${RELEASE_TAG}: Lean Router/NGFW Core (47 plugins & 4 Curated Starter Packs), Linux 6.12 LTS nftables firewall, Super-Slim Edge NGFW UEFI UKI, NetFlow/IPFIX/sFlow Collector Studio, NetBox/LibreNMS/Topology Studio, Blackbox eBPF Threat-LLM Harvester, Custom Hardened Kernels, ZFSBootMenu & Btrfs + Snapper Root, Minimal Edition, Air-Gapped Plugin Cache, KVM/LXC Hypervisor, Browser K9s, Vigilante Autonomous SOC, On-Demand AI Copilot & Offline Docs Portal, 2-Host High Availability, Ghost-in-the-Ring rootkit hunter, and Post-Quantum Rosenpass VPN.`,
};

export default function DocsOverviewPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Documentation Portal • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Axonwall Documentation
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Welcome to the official Axonwall documentation. Axonwall is an enterprise-grade open-source router,
          Next-Generation Firewall (NGFW), Zero-Surface Edge UKI, OpenZFS NAS, Sovereign AI Gateway, and K3s SecOps
          platform engineered on modern Linux, <code className="text-[var(--theme-accent-hover)] font-mono">nftables</code>,
          Post-Quantum Dual-KEM cryptography, and Ring-0 eBPF telemetry.
        </p>
      </div>

      {/* Feature Navigation Grid */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-5 h-5 text-[var(--theme-accent-hover)]" /> Explore Core Subsystems &amp; Setup Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/docs/deployment-guides"
            className="p-5 rounded-xl bg-[var(--theme-card)]/80 border border-sky-500/40 hover:border-sky-400 hover:bg-[var(--theme-card)] transition group block md:col-span-2"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Server className="w-4 h-4 text-sky-400" />
                <span>Deployment Topologies: Home-Lab All-in-One, Midrange Vault Cluster &amp; Production Data Center HA</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-sky-400 transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Step-by-step architecture guides with illustrated diagrams and sizing charts covering Single-Host All-in-One (<code className="font-mono">zeus</code> vUKI + <code className="font-mono">ichabod</code>), Midrange (<code className="font-mono">ichabod</code> + <code className="font-mono">zeus</code> + Vault + K3s/Storage), and Production Data Center (2x bare-metal UKIs + 2x HA Masters + isolated Vault + K3s/NVMe-oF).
            </p>
          </Link>

          <Link
            href="/docs/edge-uki-ngfw"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-accent)]/40 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Cpu className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Super-Slim Edge NGFW (Single-File UEFI UKI)</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Zero-surface perimeter UKI running axonwall-satellite as pure-Go PID 1 with CONFIG_MODULES=n, zero shell/userland, sub-1.2s RAM boot, pure-Go Cloud-Init, Dual-Stack IPv6, and Active-Standby Edge HA.
            </p>
          </Link>

          <Link
            href="/docs/custom-kernel"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-indigo-500/40 hover:border-indigo-500 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Lock className="w-4 h-4 text-indigo-400" />
                <span>Custom Hardened Kernels &amp; Hardware Studio</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-indigo-400 transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Universal Linux 6.12 LTS KSPP + k3s + OpenZFS + nftables + eBPF kernels, live host hardware inventory, 25-check kernel posture audit (/boot/config-* &amp; /proc/config.gz), hardware-locked localmodconfig stripped builds, and ZFSBootMenu / A-B safe staging.
            </p>
          </Link>

          <Link
            href="/docs/eluvix-ai-router"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-purple-500/40 hover:border-purple-500 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Eluvix Sovereign AI Router &amp; DLP Guard</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-purple-400 transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Switchyard 4-tier local/frontier model routing, PrivacyGuard reversible PII &amp; secret tokenization before cloud egress, PromptGuard injection filter, and 8 autonomous agent harnesses.
            </p>
          </Link>
          <Link
            href="/docs/high-availability#two-host-setup"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-accent)]/40 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <ArrowRightLeft className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>High Availability &amp; 2-Host Setup Guide</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Step-by-step 2-host walkthrough: Keepalived VRRP, conntrackd FTFW sync, mTLS HA PKI enrollment, Chrony NTP peering, OpenLDAP syncrepl, SQLite WAL streaming, and ZFS Send/Recv.
            </p>
          </Link>

          <Link
            href="/docs/ghost-in-the-ring-rootkits"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-accent)]/40 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Bug className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Ghost-in-the-Ring &amp; 5-Hook BPF-LSM Guard</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              8-engine malware suite (rkhunter, chkrootkit, ClamAV, AIDE, YARA, Lynis, unhide, debsums) paired with 5-hook CO-RE BPF-LSM Ring-0 containment, Linux 6.9+ BPF_TOKEN UserNS mediation, /proc/kcore prog_idr diffing, and Silicon PMU LBR.
            </p>
          </Link>

          <Link
            href="/docs/threat-harvester"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-cyan-500/40 hover:border-cyan-500 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Binary className="w-4 h-4 text-cyan-400" />
                <span>Axonwall Blackbox: eBPF Threat-LLM Harvester</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-cyan-400 transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Opt-in Ring-0 TCX flow sketches, sched_process_exec / memfd_create lineage, guarded TLS uprobes, mandatory pre-disk DLP redaction, Crypto-PAn anonymization, and Dual-Track SFT/RLVR ChatML JSONL + Apache Parquet corpus export.
            </p>
          </Link>

          <Link
            href="/docs/post-quantum-rosenpass"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <KeyRound className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Post-Quantum Rosenpass Dual-KEM VPN</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Hybrid Classic McEliece 460896 + ML-KEM-512 (Kyber-512) key exchange rotating kernel WireGuard Pre-Shared Keys every 120 seconds against Harvest-Now-Decrypt-Later quantum threats.
            </p>
          </Link>

          <Link
            href="/docs/cli-super-configurator"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Terminal className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Neovim Super Configurator &amp; ZSH Shell</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Hyperfocused Lua form TUI (axonwall-config) with native Vim motions across 14 domains, standalone axonwall-tui NastyMap topology simulator, axonwallctl netflow CLI, and Oh My Zsh + Starship workstation.
            </p>
          </Link>

          <Link
            href="/docs/vigilant-octo-waffle"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Shield className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Vigilant Octo Waffle (VOW) DevSecOps</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Turnkey K3s DevSecOps &amp; GitOps stack (Argo CD / Flux, Gitea, Tekton, Vault, DefectDojo, Wazuh, Cilium, Tetragon) with zero-touch OpenLDAP RBAC provisioning.
            </p>
          </Link>

          <Link
            href="/docs/vigilante-cyber-ops"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-accent)]/40 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <ShieldAlert className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Vigilante Autonomous SOC &amp; SOAR</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Unified Cyber Operations platform (core-vigilante): BattleStation live triage, Attack Graph correlation, Cyber Deception honeynets, Purple Team adversary emulation, and SOAR playbooks.
            </p>
          </Link>

          <Link
            href="/docs/kvm-lxc-hypervisor"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Server className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>KVM/QEMU Hypervisor, LXC &amp; VFIO</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Native core-virt hypervisor orchestrating ZFS zvol-backed QEMU/KVM virtual machines, unprivileged LXC containers with Linux 6.9+ BPF_TOKEN delegation, IOMMU PCIe/GPU VFIO passthrough, vnet/tap telemetry, and HTML5 noVNC consoles.
            </p>
          </Link>

          <Link
            href="/docs/modular-architecture"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Cpu className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Lean Core &amp; Plugins (5 Core Roles + 42 Extensions)</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Lean Router/NGFW Core defaults (<code className="font-mono">core-firewall</code> active; 4 remaining Core Roles &amp; 42 Extension Plugins opt-in), zero-role <code className="font-mono">minimal</code> edition, 4 Curated Starter Packs, on-demand <code className="font-mono">ai-copilot</code> &amp; offline <code className="font-mono">docs-portal</code>, and Air-Gapped Plugin Cache.
            </p>
          </Link>

          <Link
            href="/docs/mcp-ai-control"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-purple-500/40 hover:border-purple-500 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>MCP Security AI Server &amp; Tactical Leases</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-purple-400 transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Disabled-by-default MCP server (/api/v1/mcp &amp; axonwallctl mcp) exposing 16 capability scopes, 16 resources, and 25 guardrailed tools across Firewall, Ring-0 eBPF &amp; BPF_TOKEN, KVM/LXC, K3s, OpenZFS NAS, and 9-Vendor Migration.
            </p>
          </Link>

          <Link
            href="/docs/identity-openldap-sso"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Lock className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Unified Identity, OpenLDAP &amp; Enterprise SSO</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Embedded N-Way Multi-Provider OpenLDAP directory, FreeRADIUS 802.1X WPA-Enterprise, OIDC/SAML2 SSO, FIDO2 WebAuthn passkeys, and zero-trust RBAC across VPN, SMB, VOW, and Eluvix.
            </p>
          </Link>

          <Link
            href="/docs/zfs-nas-storage"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Layers className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>ZFS NAS Storage &amp; Axonwall Vault</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              OpenZFS Stripe/Mirror/RAID-Z/dRAID pools, SPL kstat ARC/L2ARC/ZIL telemetry, Samba SMB3 with VSS shadow copies, NFSv4/iSCSI, and SeaweedFS S3 Vault with B-14 Internal PKI CA.
            </p>
          </Link>

          <Link
            href="/docs/k3s-kubernetes"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Server className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Kubernetes (K3s) &amp; OpenEBS</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              WireGuard flannel mesh, 2-node HA auto-join, axonwall-kubeconfig --vip sync, Linux 6.9+ UserNamespacesSupport (hostUsers: false) with BPF_TOKEN profiles, and OpenEBS ZFS-LocalPV &amp; Mayastor NVMe-oF.
            </p>
          </Link>

          <Link
            href="/docs/installer-raid-zfs"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Download className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Multi-Disk RAID, Btrfs &amp; ZFSBootMenu Install</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Choose between ZFSBootMenu v3.1.x Root-on-ZFS Boot Environments, in-kernel Btrfs + Snapper Root (single-disk or native RAID-1), mdadm RAID-1 A/B Dual-Root slots, or Standard Single-Root rolling Linux mode.
            </p>
          </Link>

          <Link
            href="/docs/architecture"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Cpu className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Architecture &amp; nftables</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Why Linux multi-core line-rate scaling replaces FreeBSD pf, A/B dual-root unbrickable updates, N-port Multi-WAN/Multi-LAN fabric, and Junos-style commit-confirm.
            </p>
          </Link>

          <Link
            href="/docs/threat-defense"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <ShieldAlert className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Threat Feeds &amp; DNS RPZ</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Dynamic IP blocklist sets with CIDR interval minimization, and Unbound RPZ sinkhole compiler with subdomain pruning.
            </p>
          </Link>

          <Link
            href="/docs/migration"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <FileCode className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Migration Studio (9 Vendor Importers)</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Consolidate pfSense, OPNsense, Proxmox VE 8.x, TrueNAS SCALE, Cisco ASA/FTD, VyOS, MikroTik RouterOS, iptables, and firewalld with rule shadowing audits and non-destructive merge.
            </p>
          </Link>

          <Link
            href="/docs/observability"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Activity className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>eBPF &amp; Kubernetes Observability</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Zero-instrumentation Ring-0 telemetry: Dual-Stack IPv4/IPv6 + QinQ VLAN XDP fast-drop, Linux 6.9+ BPF_TOKEN_CREATE delegation, Coroot eBPF APM, OpenZFS ARC/ZIL kstats, and live NFLOG/SSE packet streams.
            </p>
          </Link>

          <Link
            href="/docs/observability#netflow-collector"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-sky-500/40 hover:border-sky-500 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Activity className="w-4 h-4 text-sky-400" />
                <span>NetFlow / IPFIX / sFlow Collector Studio</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-sky-400 transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Multi-protocol NetFlow v5/v9, IPFIX (UDP/TCP/TLS 1.3 mTLS) &amp; sFlow v5 ingest, dual-stack eBPF self-export with TCP RTT/retransmits, pure-Go MMDB GeoIP/ASN, FRR BGP/K3s/conntrack enrichment, FQL ClickHouse SQL pushdown, 95th-pct reports, 7d×24h EWMA baselines &amp; Fleet Federation.
            </p>
          </Link>

          <Link
            href="/docs/hardware-telemetry"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Cpu className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Hardware Sensors, Optical DOM &amp; Web Shell</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Linux hwmon thermal/voltage telemetry, SFP+/QSFP28 Optical DOM dBm transceiver diagnostics, RBAC Console Command Runner, KVM noVNC consoles, and physical TUI shell.
            </p>
          </Link>

          <Link
            href="/docs/gitops-audit"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <GitBranch className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>GitOps Revisions &amp; Etckeeper /etc Audit</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Immutable Git-backed YAML revision history (/var/lib/axonwall/gitops), side-by-side structural diffs, instant rollback, and Etckeeper host /etc configuration versioning.
            </p>
          </Link>

          <Link
            href="/docs/api-reference"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Server className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>REST, Agent Socket &amp; Terraform Reference</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Programmatic OpenAPI / REST endpoints, SSE streams, Fleet &amp; MCP APIs, privileged Unix socket IPC, and official Terraform / OpenTofu provider.
            </p>
          </Link>

          <Link
            href="/docs/themes"
            className="p-5 rounded-xl bg-[var(--theme-card)]/60 border border-[var(--theme-border)] hover:border-[var(--theme-accent)]/40 hover:bg-[var(--theme-card)] transition group block"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Palette className="w-4 h-4 text-[var(--theme-accent-hover)]" />
                <span>Theme Engine &amp; Custom Repositories</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-accent-hover)] transition transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Customize Web Console palettes, import Winnegans-compatible theme manifests and Git repositories, and style ZFSBootMenu pre-boot UEFI splash and ANSI palettes.
            </p>
          </Link>
        </div>
      </section>

      {/* Installation Guide */}
      <section id="installation" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Download className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Installation &amp; Deployment
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Axonwall can be installed as bare-metal appliance firmware via bootable UEFI/BIOS ISO (available in both{' '}
          <strong>Debian 13 Trixie</strong> and lightweight <strong>Alpine Linux</strong> flavors—with all{' '}
          <strong>four appliance editions</strong> unified directly inside{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-debian13-amd64.iso</code> and selectable from the
          bootloader menu or installer TUI as <code className="text-[var(--theme-text)] font-mono">axonwall</code> (Converged NGFW),{' '}
          <code className="text-amber-300 font-mono">minimal</code> (Reduced Attack Surface),{' '}
          <code className="text-[var(--theme-text)] font-mono">vault</code> (Immutable S3 Backup), or{' '}
          <code className="text-cyan-300 font-mono">k3s-storage</code> (Barebones K3s + OpenZFS/OpenEBS Storage Host)),
          deployed inside virtualization platforms (Proxmox VE, KVM, ESXi), or installed on existing Debian/Ubuntu systems via{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">.deb</code>.
        </p>

        <div className="space-y-4">
          <h3 className="text-base font-semibold text-[var(--theme-text)]">Option 1: Bare Metal UEFI Appliance (Recommended)</h3>
          <p className="text-xs text-[var(--theme-text-muted)]">
            Flash the Axonwall ISO to a USB flash drive using BalenaEtcher, Rufus (DD mode), or the Linux{' '}
            <code className="text-[var(--theme-text)]">dd</code> utility:
          </p>
          <CodeBlock
            title="Flash ISO to USB Drive & Verify SHA-256"
            language="bash"
            code={`# Download and verify the unified ${RELEASE_TAG} Debian 13 (NGFW, Minimal, Vault & K3s-Storage) ISO
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall-debian13-amd64.iso
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall-debian13-amd64.iso.sha256
sha256sum -c axonwall-debian13-amd64.iso.sha256

# Flash to USB drive: replace /dev/sdX with your destination USB drive
sudo dd if=axonwall-debian13-amd64.iso of=/dev/sdX bs=4M status=progress conv=fsync`}
          />
          <Callout type="tip" title="Four Editions & Four Partitioning Modes: A/B Dual-Root, ZFSBootMenu (ZBM), Btrfs + Snapper, or Rolling Single-Root">
            During installation (or via <code className="font-mono">--unattended</code> / <code className="font-mono">cloud-init</code> preseed / GRUB &amp; ISOLINUX boot menu), select the{' '}
            <code className="text-[var(--theme-accent-hover)] font-mono">axonwall</code> Converged NGFW edition, the{' '}
            <code className="text-amber-300 font-mono">minimal</code> Reduced Attack Surface edition, the{' '}
            <code className="text-[var(--theme-accent-hover)] font-mono">vault</code> Immutable S3 Backup edition, or the{' '}
            <code className="text-cyan-300 font-mono">k3s-storage</code> Barebones K3s + OpenZFS/OpenEBS Storage Host edition, and choose between four
            partitioning layouts:
            <ul className="list-disc list-inside mt-2 space-y-1 text-[var(--theme-text)]">
              <li>
                <strong>A/B Dual-Root Appliance Mode (Default):</strong> Allocates two identical root slots (
                <code className="text-[var(--theme-accent-hover)] font-mono">axon_root_a</code> and{' '}
                <code className="text-[var(--theme-accent-hover)] font-mono">axon_root_b</code>—8 GB, 16 GB, 32 GB, or custom) with
                hardware watchdog fallback and dedicated persistent data (<code className="text-[var(--theme-accent-hover)] font-mono">/var/lib/axonwall</code>).
              </li>
              <li>
                <strong>ZFSBootMenu Root-on-ZFS Mode (<code className="text-[var(--theme-accent-hover)] font-mono">zbm</code>):</strong>{' '}
                Boots directly from an OpenZFS root pool (<code className="text-[var(--theme-accent-hover)] font-mono">zroot/ROOT/*</code>)
                across Stripe, Mirror, RAID-Z, or dRAID topologies with zero-copy snapshot Boot Environments and
                pre-boot watchdog auto-revert.
              </li>
              <li>
                <strong>Btrfs + Snapper Root Mode (<code className="text-cyan-300 font-mono">btrfs</code>):</strong>{' '}
                In-kernel Copy-on-Write alternative to ZBM with flat subvolumes (<code className="font-mono">@</code>, <code className="font-mono">@snapshots</code>, <code className="font-mono">@var_log</code>, <code className="font-mono">@var_lib_axonwall</code>), single-disk <code className="font-mono">zstd</code> or native Btrfs RAID-1, pre/post Snapper pairs, and bootable GRUB2 snapshot rollback.
              </li>
              <li>
                <strong>Standard Linux Single-Root Rolling Mode (<code className="text-[var(--theme-accent-hover)] font-mono">rolling</code>):</strong> Traditional single root filesystem for
                operators who prefer standard <code className="font-mono">apt</code> rolling upgrades on large single disks.
              </li>
            </ul>
          </Callout>

          <h3 className="text-base font-semibold text-[var(--theme-text)] pt-4">Option 2: Proxmox VE / KVM Cloud QCOW2 Image &amp; Edge UKI</h3>
          <p className="text-xs text-[var(--theme-text-muted)]">
            Import the pre-built Cloud-Init QCOW2 image (<code className="text-[var(--theme-text)] font-mono">axonwall-debian13-amd64-cloud.qcow2</code>)
            or boot the stateless <code className="text-[var(--theme-text)] font-mono">axonwall-edge-sku-vm-virtio.efi</code>{' '}
            Unified Kernel Image directly into RAM:
          </p>
          <CodeBlock
            title="Proxmox VE Cloud-Init QCOW2 Import"
            language="bash"
            code={`wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall-debian13-amd64-cloud.qcow2
qm create 9000 --name axonwall-ngfw --memory 4096 --cores 4 --net0 virtio,bridge=vmbr0 --net1 virtio,bridge=vmbr1
qm importdisk 9000 axonwall-debian13-amd64-cloud.qcow2 local-zfs
qm set 9000 --scsihw virtio-scsi-single --scsi0 local-zfs:vm-9000-disk-0,discard=on --ide2 local-zfs:cloudinit --boot c --bootdisk scsi0`}
          />

          <h3 className="text-base font-semibold text-[var(--theme-text)] pt-4">Option 3: Official APT Repository &amp; Debian Packages (.deb)</h3>
          <p className="text-xs text-[var(--theme-text-muted)]">
            For existing Debian 12 (Bookworm) / 13 (Trixie) or Ubuntu 24.04 LTS servers, install and keep Axonwall updated
            from the GPG-signed <code className="font-mono text-[var(--theme-text)]">apt.axonwall.com</code> repository
            (<code className="font-mono text-[var(--theme-text)]">trixie</code> / <code className="font-mono text-[var(--theme-text)]">stable</code> for tagged releases, or{' '}
            <code className="font-mono text-[var(--theme-text)]">rolling</code>; companions <code className="font-mono text-[var(--theme-text)]">axonwall-minimal</code>,{' '}
            <code className="font-mono text-[var(--theme-text)]">axonwall-vault</code>, and <code className="font-mono text-[var(--theme-text)]">axonwall-k3s-storage</code> are all published).
            Do not add <code className="font-mono text-[var(--theme-text)]">axonwall.sources</code> on Dual-Root ZFS A/B ISO appliances—continue using <code className="font-mono text-[var(--theme-text)]">axonwall-update</code> there.
          </p>
          <CodeBlock
            title="Install via Official APT Repository (apt.axonwall.com)"
            language="bash"
            code={`# Import the Axonwall APT archive keyring and add the DEB822 source (stable: trixie, or swap to axonwall-rolling.sources)
sudo install -m 0755 -d /usr/share/keyrings
curl -fsSL https://apt.axonwall.com/axonwall-archive-keyring.gpg | sudo tee /usr/share/keyrings/axonwall-archive-keyring.gpg >/dev/null
curl -fsSL https://apt.axonwall.com/axonwall.sources | sudo tee /etc/apt/sources.list.d/axonwall.sources >/dev/null

# Install Axonwall (or axonwall-minimal / axonwall-vault / axonwall-k3s-storage)
sudo apt-get update
sudo apt-get install -y axonwall

# Verify running services
sudo systemctl status axonwalld axonwall-ui axonwall-controller`}
          />
          <CodeBlock
            title="Alternative: Offline Direct .deb Download"
            language="bash"
            code={`# Download and verify standalone ${RELEASE_TAG} package from GitHub Releases
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall_${RELEASE_VERSION}_amd64.deb
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall_${RELEASE_VERSION}_amd64.deb.sha256
sha256sum -c axonwall_${RELEASE_VERSION}_amd64.deb.sha256
sudo apt-get install -y ./axonwall_${RELEASE_VERSION}_amd64.deb`}
          />

          <h3 className="text-base font-semibold text-[var(--theme-text)] pt-4">Option 4: Docker Compose Testing Container</h3>
          <CodeBlock
            title="compose.yaml"
            language="yaml"
            code={`services:
  axonwall:
    image: ghcr.io/axonwall/axonwall:${RELEASE_TAG}
    cap_add:
      - NET_ADMIN
      - NET_RAW
    network_mode: host
    volumes:
      - /etc/axonwall:/etc/axonwall
      - /run/axonwall:/run/axonwall
    restart: unless-stopped`}
          />
        </div>
      </section>

      {/* Quickstart Guide */}
      <section id="quickstart" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Zap className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Quickstart &amp; First Boot
        </h2>
        <div className="space-y-4 text-xs sm:text-sm text-[var(--theme-text)] leading-relaxed">
          <p>
            Upon initial startup, Axonwall configures the primary Ethernet adapter as LAN with DHCP server enabled and
            starts the TLS-multiplexed Web Console on port <code className="text-[var(--theme-accent-hover)] font-mono">2966</code>:
          </p>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-[var(--theme-text-muted)] font-medium">Default Web Console:</span>
              <p className="font-mono text-[var(--theme-accent-hover)] font-semibold mt-0.5">https://192.168.1.1:2966</p>
            </div>
            <div>
              <span className="text-[var(--theme-text-muted)] font-medium">Default Credentials:</span>
              <p className="font-mono text-[var(--theme-text)] mt-0.5">
                Username: <code className="text-[var(--theme-accent-hover)]">admin</code> | Password: <code className="text-[var(--theme-accent-hover)]">axonwall</code>
              </p>
            </div>
            <div>
              <span className="text-[var(--theme-text-muted)] font-medium">Neovim Super Configurator:</span>
              <p className="font-mono text-[var(--theme-accent-hover)] font-semibold mt-0.5">axonwall-config</p>
            </div>
          </div>

          <Callout type="warning" title="Commit-Confirm Safety (60–120s Auto-Revert)">
            Whenever you modify interface assignments, IP addresses, or firewall rules in the console or CLI, Axonwall
            initiates a <strong>60–120 second Commit-Confirm timer</strong> (the Web Console defaults to 60–120s, while{' '}
            <code className="font-mono text-amber-300">axonwallctl apply</code> arms a <strong>120-second</strong> confirmation window by default unless{' '}
            <code className="font-mono text-amber-300">--no-confirm</code> is explicitly passed). If your changes interrupt connectivity, the
            system automatically rolls back to the previous verified configuration bundle without locking you out.
          </Callout>
        </div>
      </section>

      {/* Hardware Requirements */}
      <section id="hardware" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Server className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Hardware Compatibility &amp; Sizing
        </h2>
        <div tabIndex={0} role="region" aria-label="Scrollable table" className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <caption className="sr-only">Hardware compatibility and sizing by deployment tier</caption>
            <thead className="bg-[var(--theme-card)]/90 text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
              <tr>
                <th scope="col" className="p-3">Deployment Tier</th>
                <th scope="col" className="p-3">Throughput Target</th>
                <th scope="col" className="p-3">Processor</th>
                <th scope="col" className="p-3">Memory</th>
                <th scope="col" className="p-3">NIC Architecture</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Edge / Satellite</td>
                <td className="p-3 text-[var(--theme-accent-hover)]">Up to 1 Gbps</td>
                <td className="p-3">Quad-Core ARM64 or Intel N100 / J4125</td>
                <td className="p-3">2 GB - 4 GB</td>
                <td className="p-3">Realtek 8125B / Intel i225-V</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">SMB / Branch Office</td>
                <td className="p-3 text-[var(--theme-accent-hover)]">2.5 Gbps - 10 Gbps</td>
                <td className="p-3">Intel Core i3/i5 12th+ Gen or AMD Ryzen 5</td>
                <td className="p-3">8 GB - 16 GB</td>
                <td className="p-3">Intel i226-V (2.5G) / Intel X520 (10G SFP+)</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Enterprise Core / Datacenter</td>
                <td className="p-3 text-[var(--theme-accent-hover)]">10 Gbps - 100 Gbps line-rate</td>
                <td className="p-3">Intel Xeon Gold / AMD EPYC (8 - 32 cores)</td>
                <td className="p-3">32 GB - 128 GB ECC</td>
                <td className="p-3">Intel E810 / Mellanox ConnectX-5/6 (eBPF/XDP)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
