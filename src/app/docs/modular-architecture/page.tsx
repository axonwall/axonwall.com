import React from 'react';
import Link from 'next/link';
import { Database, HardDrive, Layers, FolderKanban, Camera, Cpu, ArrowRightLeft, ShieldCheck, Zap, Server, ShieldAlert, Terminal } from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';

export const metadata = {
  title: 'Lean Core & Modular Plugin Architecture: 5 Core Roles & 42 Extensions | Axonwall Documentation',
  description:
    'Comprehensive documentation for Axonwall Lean Router/NGFW Core defaults (5 Core Roles + 42 opt-in Extension Plugins = 47 manifests), Zero-Role minimal edition, 4 Curated Starter Packs, on-demand ai-copilot & offline docs-portal, Air-Gapped Plugin Cache, and upgrade preservation.',
};

export default function ModularArchitectureDocPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Lean Core &amp; Modular Plugin Architecture • 47 Plugins + 4 Starter Packs
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Lean Router/NGFW Core &amp; 47 Modular Plugins
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Axonwall boots with a <strong>Lean Router/NGFW Core</strong> on the standard <code className="text-[var(--theme-accent-hover)] font-mono">axonwall</code> edition: <code className="text-[var(--theme-accent-hover)] font-mono">core-firewall</code> (nftables + Flowtable, WireGuard, Kea DHCP, Unbound DNS) is active out of the box, while the remaining <strong>4 Core Roles</strong> and all <strong>42 Extension Plugins</strong> (47 manifests total) stay disabled until opted in individually, via <strong>4 Curated Starter Packs</strong>, or across zero-role <code className="text-amber-300 font-mono">minimal</code> hosts.
        </p>
      </div>

      {/* Role Comparison Table */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Feature & Architecture Comparison: Axonwall Converged Appliance
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Traditional homelab and enterprise infrastructure forced organizations to deploy separate physical appliances or complex nested hypervisors for firewalls, storage, and container runtimes. Axonwall unifies them with native Linux kernel performance, atomic commit-confirm rollback, and zero-drop HA replication.
        </p>

        <div tabIndex={0} role="region" aria-label="Scrollable table" className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--theme-card)] text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
              <tr>
                <th scope="col" className="p-3">Capability / Subsystem</th>
                <th scope="col" className="p-3">Axonwall Converged OS</th>
                <th scope="col" className="p-3">Dedicated Storage Appliances</th>
                <th scope="col" className="p-3">Legacy Firewalls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Core Firewall Engine</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">Modular plugin (<code className="text-[var(--theme-accent-hover)]">core-firewall</code>), Linux multi-core nftables + Flowtable HW offload</td>
                <td className="p-3 text-[var(--theme-text-muted)]">Basic iptables/docker bridges; no NGFW or stateful routing</td>
                <td className="p-3 text-[var(--theme-text)]">Monolithic FreeBSD pf (single-lock bottleneck on 10G+)</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Host-Mode Operation</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">Yes: Disable firewall to run pure ZFS NAS / K3s host</td>
                <td className="p-3 text-[var(--theme-text)]">Default storage host mode only</td>
                <td className="p-3 text-rose-400">No (firewall is mandatory and cannot be disabled)</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Storage Subsystem</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">Native OpenZFS (Stripe, Mirror, RAID-Z1/Z2/Z3, dRAID) + VSS Shadow Copies</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">Native OpenZFS (ZFS pool manager)</td>
                <td className="p-3 text-rose-400">Root ZFS boot only; no NAS file sharing or RAID management</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Kubernetes Engine</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">K3s + OpenEBS distributed CSI (ZFS-LocalPV & Mayastor NVMe-oF)</td>
                <td className="p-3 text-amber-400">Deprecated k3s in legacy storage OS (migrated to standard Docker Engine)</td>
                <td className="p-3 text-rose-400">None</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">2-Node True HA</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">Full state sync: VRRP, conntrackd, SQLite DBs, ZFS snapshots & K3s token auto-join</td>
                <td className="p-3 text-[var(--theme-text-muted)]">Dual-controller SAS hardware only; no 2-node commodity HA</td>
                <td className="p-3 text-[var(--theme-text-muted)]">CARP + XMLRPC config sync; no file or container replication</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Hypervisor &amp; Cyber SOC</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">Native KVM/QEMU + LXC + VFIO (<code className="text-[var(--theme-accent-hover)]">core-virt</code>) &amp; Autonomous SOC (<code className="text-[var(--theme-accent-hover)]">core-vigilante</code>)</td>
                <td className="p-3 text-[var(--theme-text-muted)]">Basic VM plugin without NGFW micro-segmentation or SOC</td>
                <td className="p-3 text-rose-400">None</td>
              </tr>
              <tr className="hover:bg-[var(--theme-card)]/30">
                <td className="p-3 font-semibold text-[var(--theme-text)]">Firmware Upgrades</td>
                <td className="p-3 text-[var(--theme-accent-hover)] font-medium">A/B Dual-Root partitions or ZFSBootMenu Boot Environments with watchdog</td>
                <td className="p-3 text-[var(--theme-text)]">GRUB boot environment snapshots</td>
                <td className="p-3 text-amber-400">In-place package upgrade (high brick risk on power loss)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Core Role Plugins */}
      <section id="core-roles" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Cpu className="w-6 h-6 text-[var(--theme-accent-hover)]" /> The 5 Core Appliance Roles (CoreCapabilitiesSchema)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Axonwall encapsulates its foundational subsystem roles into five schema-governed capabilities under{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">capabilities:</code> in <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/system.yaml</code>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-accent)]/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <ShieldCheck className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>core-firewall</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-accent)]/10 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30">DEFAULT ON</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Schema key: <code className="text-[var(--theme-accent-hover)] font-mono">firewallEnabled: true</code>. Multi-core line-rate <code className="text-[var(--theme-text)] font-mono">nftables</code> packet filtering, Dual-Stack IPv4/IPv6 + QinQ VLAN eBPF XDP fast-drop, stateful NAT, Suricata 7+ IPS, CrowdSec, GeoIP sets, Unbound DNS RPZ, and FRR BGP/OSPF multi-WAN routing.
            </p>
            <div className="pt-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
              When toggled off: Compiles an atomic Host-Mode ruleset permitting management, SMB/NFS/iSCSI, KVM bridges, and K3s node traffic without router forwarding.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Database className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>core-nas</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-border)] text-[var(--theme-text)]">OPT-IN</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Schema key: <code className="text-[var(--theme-accent-hover)] font-mono">nasEnabled: true</code>. Enterprise OpenZFS pool &amp; dataset orchestration (<code className="text-[var(--theme-text)] font-mono">/etc/axonwall/storage.yaml</code>): SLOG/L2ARC/hot-spare tiering, SPL kstat ARC/L2ARC/ZIL telemetry, POSIX ACLs, Samba SMB3 with VSS Shadow Copies, NFSv4, iSCSI targets, and SeaweedFS S3 Object-Lock Vault.
            </p>
            <div className="pt-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
              HA Failover: Incremental ZFS send/recv streams with automatic VRRP MASTER promotion.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Cpu className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>core-k3s</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-border)] text-[var(--theme-text)]">OPT-IN</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Schema key: <code className="text-[var(--theme-accent-hover)] font-mono">k3sEnabled: true</code>. Lightweight Kubernetes (<code className="text-[var(--theme-text)] font-mono">/etc/axonwall/k3s.yaml</code>) with bundled <code className="text-[var(--theme-text)] font-mono">k3s</code> &amp; <code className="text-[var(--theme-text)] font-mono">k9s</code> binaries, WireGuard flannel or Cilium eBPF mesh, embedded-etcd HA auto-join over mTLS, Linux 6.9+ <code className="text-[var(--theme-text)] font-mono">UserNamespacesSupport</code> + <code className="text-[var(--theme-text)] font-mono">BPF_TOKEN</code> profiles, and OpenEBS ZFS-LocalPV &amp; Mayastor NVMe-oF storage classes.
            </p>
            <div className="pt-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
              Kubeconfig &amp; UI: Synced via <code className="text-[var(--theme-text)]">axonwall-kubeconfig --vip</code> • Browser Explorer at <code className="text-[var(--theme-text)]">/k3s/explorer</code>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <Server className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>core-virt</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-border)] text-[var(--theme-text)]">OPT-IN</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Schema key: <code className="text-[var(--theme-accent-hover)] font-mono">virtEnabled: true</code>. Native Type-1 Linux hypervisor (<code className="text-[var(--theme-text)] font-mono">/etc/axonwall/virt.yaml</code>) managing QEMU/KVM virtual machines backed by ZFS zvols, unprivileged LXC containers with Linux 6.9+ <code className="text-[var(--theme-text)] font-mono">BPF_TOKEN</code> delegation, IOMMU PCIe/GPU VFIO passthrough, HTML5 noVNC consoles, and Hosted Virtual Edge UKI micro-VMs.
            </p>
            <div className="pt-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
              Docs: <Link href="/docs/kvm-lxc-hypervisor" className="text-[var(--theme-accent-hover)] hover:underline">/docs/kvm-lxc-hypervisor</Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-bold text-[var(--theme-text)] text-base">
                <ShieldAlert className="w-5 h-5 text-[var(--theme-accent-hover)]" />
                <span>core-vigilante</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-500/30">REQUIRES core-k3s</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Schema key: <code className="text-[var(--theme-accent-hover)] font-mono">vigilanteEnabled: true</code> (requires <code className="text-[var(--theme-text)] font-mono">k3sEnabled: true</code>). Deploys the Vigilante Autonomous Cyber Operations suite (<code className="text-[var(--theme-text)] font-mono">/etc/axonwall/vigilante.yaml</code>): BattleStation triage, Attack Graph engine, Cyber Deception honeypots, Purple Team emulation, and SOAR playbooks.
            </p>
            <div className="pt-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
              Docs: <Link href="/docs/vigilante-cyber-ops" className="text-[var(--theme-accent-hover)] hover:underline">/docs/vigilante-cyber-ops</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 42 Opt-In Extension Plugins & Starter Packs */}
      <section id="extension-plugins" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Zap className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 42 Opt-In Extension Plugins, Starter Packs &amp; Air-Gapped Cache
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Beyond the 5 Core Roles, Axonwall includes <strong>42 first-party opt-in extension plugins</strong> governed declaratively in{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/system.yaml</code>, interactively in{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">/system/plugins</code> (with category filters &amp; dependency impact previews), or via{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">axonwallctl plugin</code>. Every non-core subsystem—including Suricata IDS, CrowdSec, FRRouting, OpenVPN, strongSwan IPsec, OpenLDAP/SSSD (<code className="font-mono">directory-ldap</code>), Enterprise SSO, High Availability, <code className="font-mono">ai-copilot</code>, offline <code className="font-mono">docs-portal</code>, Web Terminal, and Zsh/Neovim Workstation (<code className="font-mono">cli-workstation</code>)—remains dormant until enabled so fresh installs boot fast with minimal attack surface. Existing v0.15.x upgrades preserve enabled plugins and <code className="font-mono text-[var(--theme-text)]">/etc/axonwall/</code> markers automatically via <code className="font-mono text-[var(--theme-accent-hover)]">runUpgradePreservation</code>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)]/90 border border-[var(--theme-accent)]/25 text-[var(--theme-text)] leading-relaxed space-y-2">
            <div className="font-bold text-[var(--theme-accent-hover)]">4 Curated Starter Packs (One-Click / Seeded Profiles)</div>
            <ul className="space-y-1 text-[var(--theme-text-muted)] list-disc list-inside">
              <li><code className="text-[var(--theme-accent-hover)] font-mono">enterprise-ngfw</code> — Suricata IDS/IPS (<code className="font-mono">suricata-ids</code>), CrowdSec (<code className="font-mono">crowdsec-bouncer</code>), FRRouting (<code className="font-mono">frr-routing</code>), High Availability (<code className="font-mono">high-availability</code>), OpenLDAP/SSSD (<code className="font-mono">directory-ldap</code>) &amp; Etckeeper (<code className="font-mono">etckeeper-audit</code>)</li>
              <li><code className="text-sky-300 font-mono">remote-access-vpn</code> — OpenVPN (<code className="font-mono">openvpn</code>), strongSwan IPsec (<code className="font-mono">ipsec-strongswan</code>), Headscale Mesh (<code className="font-mono">headscale</code>) &amp; Rosenpass PQ-PSK (<code className="font-mono">rosenpass</code>)</li>
              <li><code className="text-amber-300 font-mono">operator-diagnostics</code> — Zsh/Neovim/Tmux Workstation (<code className="font-mono">cli-workstation</code>), Packet Diagnostics (<code className="font-mono">packet-diagnostics</code>), Web Terminal (<code className="font-mono">web-terminal</code>) &amp; Etckeeper Audit (<code className="font-mono">etckeeper-audit</code>)</li>
              <li><code className="text-purple-300 font-mono">ai-observability</code> — Opt-in <code className="font-mono">ai-copilot</code>, MCP AI Control (<code className="font-mono">mcp-ai-control</code>), Coroot eBPF APM (<code className="font-mono">coroot-ebpf-apm</code>), NetFlow Collector (<code className="font-mono">netflow-collector</code>) &amp; Topology Studio (<code className="font-mono">topology-studio</code>)</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-card)]/90 border border-sky-500/25 text-[var(--theme-text)] leading-relaxed space-y-2">
            <div className="font-bold text-sky-300">On-Demand Provisioning &amp; Air-Gapped Plugin Cache</div>
            <p className="text-[var(--theme-text-muted)]">
              Plugins bundle SHA-256-verified archives and isolated per-plugin <code className="font-mono text-[var(--theme-text)]">bin/</code> trees (including RSA-4096 detached SHA-256 signature verified offline <code className="font-mono text-[var(--theme-accent-hover)]">docs-portal</code> bundles with transparent <code className="font-mono">https://axonwall.com/docs</code> fallback when uninstalled). For air-gapped networks, build offline bundles with <code className="font-mono text-[var(--theme-text)]">scripts/build-plugins-bundle.sh</code>, unpack into <code className="font-mono text-[var(--theme-text)]">/var/lib/axonwall/plugin-cache/&lt;os&gt;/</code>, and verify with <code className="font-mono text-[var(--theme-accent-hover)]">axonwallctl plugin cache-status</code>—<code className="font-mono">axonwalld</code> verifies <code className="font-mono">manifest.json</code> SHA-256 checksums fail-closed before local <code className="font-mono">apt-get</code> / <code className="font-mono">apk --no-network</code> install.
            </p>
          </div>
        </div>

        <div tabIndex={0} role="region" aria-label="Scrollable table" className="overflow-x-auto rounded-xl border border-[var(--theme-border)]">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[var(--theme-card)]/90 text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
              <tr>
                <th scope="col" className="p-3">Plugin ID</th>
                <th scope="col" className="p-3">Default State</th>
                <th scope="col" className="p-3">Domain YAML</th>
                <th scope="col" className="p-3">Subsystem Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">cli-workstation</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">operator-diagnostics</code>)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Bundled <code className="font-mono">vim</code> &amp; <code className="font-mono">neovim</code> Super Configurator (<code className="font-mono">axonwall-config</code>), Oh My Zsh + Starship shell, Tmux, <code className="font-mono">kubectl</code> &amp; <code className="font-mono">helm</code> v3 (core falls back safely to <code className="font-mono">/bin/bash</code> until installed)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">host-malware-rootkit</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">security.yaml</td>
                <td className="p-2.5">Ghost-in-the-Ring 8-scanner host defense + 5-hook CO-RE BPF-LSM Ring-0 &amp; <code className="font-mono">BPF_TOKEN</code> mediator (<code className="font-mono">hostDefense:</code>)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">coroot-ebpf-apm</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">ai-observability</code>)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Zero-instrumentation Ring-0 eBPF service map, TLS uprobes, 99 Hz FlameGraphs, automated RCA, and OpenZFS ARC/ZIL correlation (<code className="font-mono">observability.ebpfApm</code>)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-[var(--theme-accent-hover)] font-semibold">suricata-ids / crowdsec-bouncer</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">enterprise-ngfw</code>)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">security.yaml</td>
                <td className="p-2.5">Inline NFQUEUE Suricata IDS/IPS signature engine and CrowdSec collaborative nftables set bouncer</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-[var(--theme-accent-hover)] font-semibold">frr-routing / openvpn / ipsec-strongswan</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">enterprise-ngfw</code> / <code className="font-mono">remote-access-vpn</code>)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">routing.yaml / vpn.yaml</td>
                <td className="p-2.5">FRRouting BGP/OSPF/BFD daemon, OpenVPN SSL/TLS server, and strongSwan IKEv2 IPsec tunnels (WireGuard core ships enabled with <code className="font-mono">core-firewall</code>)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-[var(--theme-accent-hover)] font-semibold">directory-ldap / enterprise-sso / identity-aware-proxy</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">directory-ldap</code> in <code className="font-mono">enterprise-ngfw</code>)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">security.yaml</td>
                <td className="p-2.5">Embedded OpenLDAP <code className="font-mono">slapd</code> + SSSD identity store (deriving Base DN &amp; HA server ID at runtime), OIDC/Entra/Okta SSO, and Zero-Trust reverse proxy</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-purple-400 font-semibold">ai-copilot / mcp-ai-control / docs-portal</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">ai-observability</code>; <code className="font-mono">docs-portal</code> on-demand)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Standalone <code className="font-mono">/ai</code> Eluvix Copilot workspace, disabled-by-default MCP server, and RSA-4096 detached SHA-256 signature verified offline <code className="font-mono">/docs</code> portal (~1.2 MB tarball)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">high-availability / fleet-controller / web-terminal</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In (<code className="font-mono">enterprise-ngfw</code> / <code className="font-mono">operator-diagnostics</code>)</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Keepalived + conntrackd VRRP clustering, multi-node fleet controller, browser TTY, packet diagnostics, config importer, and Etckeeper GitOps audit</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-cyan-400 font-semibold">ebpf-threat-harvester</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">security.yaml</td>
                <td className="p-2.5">Axonwall Blackbox Ring-0 TCX/tracepoint/uprobe flight recorder &amp; Dual-Track SFT/RLVR JSONL + Apache Parquet Threat-LLM dataset harvester (<code className="font-mono">threatHarvester:</code>)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">rosenpass</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">vpn.yaml</td>
                <td className="p-2.5">Post-Quantum Dual-KEM VPN (Classic McEliece 460896 + ML-KEM-512 / Kyber-512) 120s WireGuard PSK rotation</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-purple-400 font-semibold">eluvix</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Sovereign AI Router (:3588 / Switchyard :8080), PrivacyGuard DLP, PromptGuard, and 8 agent harnesses (<code className="font-mono">eluvix:</code>)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">vigilant-octo-waffle</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">k3s.yaml</td>
                <td className="p-2.5">Turnkey K3s DevSecOps &amp; GitOps platform (Argo CD / Flux, Gitea, Vault, Wazuh, Tetragon) under <code className="font-mono">vow:</code></td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">headscale</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">vpn.yaml</td>
                <td className="p-2.5">Self-hosted sovereign Tailscale coordination plane with embedded DERP relay and OpenLDAP OIDC integration</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">tailscale</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">vpn.yaml</td>
                <td className="p-2.5">Mesh VPN client/subnet-router agent joining either sovereign Headscale or Tailscale SaaS tailnets</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">haproxy</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">services.yaml</td>
                <td className="p-2.5">High-performance L4/L7 reverse proxy, TLS/SNI termination, ACME automation, and health-checked backend pools</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">freeradius</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">services.yaml</td>
                <td className="p-2.5">802.1X WPA2/WPA3-Enterprise EAP-TLS / PEAP authentication backed by embedded OpenLDAP</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">netbox</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">services.yaml</td>
                <td className="p-2.5">NetBox v4 DCIM &amp; IPAM Source of Truth deployed in K3s (<code className="font-mono">core-k3s</code>) with OpenLDAP SSO (<code className="font-mono">svc-netbox</code>) and idempotent Axonwall inventory sync</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">librenms</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">services.yaml</td>
                <td className="p-2.5">LibreNMS SNMPv2c/v3, LLDP/CDP/FDB discovery, optical DOM &amp; alert webhook hub (<code className="font-mono">core-k3s</code> or external) with OpenLDAP SSO (<code className="font-mono">svc-librenms</code>) and NetBox Triad sync</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">topology-studio</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">topology.yaml</td>
                <td className="p-2.5">Interactive <code className="font-mono">@xyflow/react</code> multi-host/WAN/K3s/cable fabric studio with strict Green/Yellow/Red health probes, WAN-excluded <code className="font-mono">lldpd</code>, phased transactional apply &amp; NetBox/LibreNMS Triad sync</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">netflow-collector</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">netflow.yaml</td>
                <td className="p-2.5">Multi-protocol NetFlow v5/v9, IPFIX (UDP/TCP/TLS 1.3 mTLS) &amp; sFlow v5 collector (<code className="font-mono">SO_REUSEPORT</code>), dual-stack eBPF self-export + <code className="font-mono">NETLINK_SOCK_DIAG</code> TCP RTT/retransmits, UDP fan-out replicator, pure-Go <code className="font-mono">.mmdb</code>/FRR BGP/K3s/conntrack NAT enrichment, 1m/5m/1h Zstd + ClickHouse SQL pushdown, 95th-pct reports, 7d×24h EWMA baselines, Fleet Federation, Prometheus <code className="font-mono">/metrics</code> &amp; FQL Studio</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">snmp</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">SNMPv2c / SNMPv3 USM encrypted polling &amp; trap daemon (<code className="font-mono">snmpd</code>) exposing IF-MIB and HOST-RESOURCES-MIB</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">nut-ups</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Network UPS Tools (<code className="font-mono">ups:</code>) USB/SNMP battery telemetry and graceful ZFS/KVM low-battery shutdown</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">ntopng</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Deep packet L7 application DPI traffic classification and historical flow analytics</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">cli-diagnostics-nastymap</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Interactive <code className="font-mono">axonwall-tui --nastymap</code> ASCII packet-path &amp; rule-trace topology simulator plus hardware diagnostics</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">cli-emacs</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Bundled GNU Emacs runtime (<code className="font-mono">emacs</code>) staged into isolated per-plugin <code className="font-mono">bin/</code> with interactive shell <code className="font-mono">PATH</code> snippet</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">cli-emacs-doom</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Doom Emacs workstation starter sharing the bundled <code className="font-mono">cli-emacs</code> runtime</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono text-sky-400 font-semibold">cli-emacs-spacemacs</td>
                <td className="p-2.5 text-[var(--theme-text-muted)]">Opt-In</td>
                <td className="p-2.5 font-mono text-[var(--theme-text-muted)]">system.yaml</td>
                <td className="p-2.5">Spacemacs configuration starter sharing the bundled <code className="font-mono">cli-emacs</code> runtime</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Code Example */}
      <section id="declarative-config" className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[var(--theme-accent-hover)]" /> Managing Roles &amp; Plugins via YAML and CLI
        </h2>
        <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
          Configure Core Roles and extension plugins declaratively in <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/system.yaml</code> (with domain-specific settings in <code className="text-[var(--theme-text)] font-mono">storage.yaml</code>, <code className="text-[var(--theme-text)] font-mono">k3s.yaml</code>, <code className="text-[var(--theme-text)] font-mono">virt.yaml</code>, <code className="text-[var(--theme-text)] font-mono">vigilante.yaml</code>, <code className="text-[var(--theme-text)] font-mono">topology.yaml</code>, and <code className="text-[var(--theme-text)] font-mono">netflow.yaml</code>), or manage plugins directly from the CLI:
        </p>

        <CodeBlock
          title="/etc/axonwall/system.yaml"
          language="yaml"
          code={`version: 1
capabilities:
  firewallEnabled: true
  nasEnabled: true
  k3sEnabled: true
  virtEnabled: true
  vigilanteEnabled: true

plugins:
  - id: cli-workstation
    enabled: true
  - id: host-malware-rootkit
    enabled: true
  - id: coroot-ebpf-apm
    enabled: true
  - id: rosenpass
    enabled: true
  - id: eluvix
    enabled: true
  - id: vigilant-octo-waffle
    enabled: true`}
        />

        <CodeBlock
          title="CLI Plugin Lifecycle, Starter Packs & Air-Gapped Cache (axonwallctl plugin)"
          language="bash"
          code={`# List all 5 Core Roles & 42 extension plugins (47 total) with live systemd & binary state
axonwallctl plugin list

# List or apply Curated Starter Packs cleanly
axonwallctl plugin pack list
sudo axonwallctl plugin pack install enterprise-ngfw

# Enable, install, remove, or inspect offline plugin cache integrity
sudo axonwallctl plugin install docs-portal
sudo axonwallctl plugin enable ai-copilot
sudo axonwallctl plugin remove ntopng
axonwallctl plugin cache-status`}
        />
      </section>
    </div>
  );
}
