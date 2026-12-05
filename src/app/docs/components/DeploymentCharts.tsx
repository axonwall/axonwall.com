import React from 'react';
import { Shield, Server, Database, Layers, ArrowRightLeft } from 'lucide-react';

interface MetricSeries {
  label: string;
  tier1Pct: number;
  tier1Text: string;
  tier2Pct: number;
  tier2Text: string;
  tier3Pct: number;
  tier3Text: string;
}

const COMPARISON_METRICS: MetricSeries[] = [
  {
    label: 'Perimeter Attack Surface Hardening (0 shells / 0 LKMs / RAM-only PID 1)',
    tier1Pct: 96,
    tier1Text: 'Virtual UKI (zeus)',
    tier2Pct: 96,
    tier2Text: 'Virtual UKI (zeus)',
    tier3Pct: 100,
    tier3Text: '2x Bare-Metal UKI',
  },
  {
    label: 'Perimeter & Control-Plane Failover Speed (RTO Convergence)',
    tier1Pct: 68,
    tier1Text: '~8s Keepalived fallback',
    tier2Pct: 72,
    tier2Text: '~8s Host VRRP fallback',
    tier3Pct: 99,
    tier3Text: '<1s Active/Standby + 6-Plane HA',
  },
  {
    label: 'Backup Ransomware Immunity (S3 Compliance Object Lock WORM)',
    tier1Pct: 45,
    tier1Text: 'Local ZFS snapshots',
    tier2Pct: 95,
    tier2Text: 'Vault Edition (30d WORM)',
    tier3Pct: 100,
    tier3Text: 'VLAN-Isolated Vault (30d WORM)',
  },
  {
    label: 'Workload, Compute & Storage Fault Isolation',
    tier1Pct: 40,
    tier1Text: '1 Chassis (Single Node)',
    tier2Pct: 82,
    tier2Text: '3 Physical Zones (N K3s)',
    tier3Pct: 100,
    tier3Text: '4 HA Zones + NVMe-oF Mayastor',
  },
];

export function TierComparisonCharts() {
  return (
    <div className="space-y-8">
      {/* Visual Horizontal Score Charts */}
      <div className="p-6 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--theme-border)]/80 pb-4">
          <div>
            <h3 className="text-base font-bold text-[var(--theme-text)]">
              Architecture Capability &amp; Resilience Comparison
            </h3>
            <p className="text-xs text-[var(--theme-text-muted)]">
              Normalized architectural posture across perimeter hardening, failover RTO, WORM backups, and blast-radius isolation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 text-sky-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-400" /> Tier 1: Home-Lab All-in-One
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" /> Tier 2: Midrange + Vault + K3s
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> Tier 3: Production Data Center HA
            </span>
          </div>
        </div>

        <div className="space-y-5">
          {COMPARISON_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-2">
              <div className="text-xs font-semibold text-[var(--theme-text)]">{metric.label}</div>
              <div className="space-y-1.5 text-[11px]">
                <div className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-3 sm:col-span-2 text-sky-300 font-mono">Home-Lab</span>
                  <div className="col-span-5 sm:col-span-7 h-2.5 rounded-full bg-[var(--theme-bg)] border border-[var(--theme-border)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: `${metric.tier1Pct}%` }}
                    />
                  </div>
                  <span className="col-span-4 sm:col-span-3 text-right text-[var(--theme-text-muted)] truncate">
                    {metric.tier1Text}
                  </span>
                </div>

                <div className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-3 sm:col-span-2 text-emerald-300 font-mono">Midrange</span>
                  <div className="col-span-5 sm:col-span-7 h-2.5 rounded-full bg-[var(--theme-bg)] border border-[var(--theme-border)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-400"
                      style={{ width: `${metric.tier2Pct}%` }}
                    />
                  </div>
                  <span className="col-span-4 sm:col-span-3 text-right text-[var(--theme-text-muted)] truncate">
                    {metric.tier2Text}
                  </span>
                </div>

                <div className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-3 sm:col-span-2 text-amber-300 font-mono">Data Center</span>
                  <div className="col-span-5 sm:col-span-7 h-2.5 rounded-full bg-[var(--theme-bg)] border border-[var(--theme-border)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${metric.tier3Pct}%` }}
                    />
                  </div>
                  <span className="col-span-4 sm:col-span-3 text-right text-[var(--theme-text-muted)] truncate">
                    {metric.tier3Text}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hardware & Topology Sizing Matrix */}
      <div tabIndex={0} role="region" aria-label="Deployment tier comparison matrix" className="overflow-x-auto">
        <table className="w-full text-left text-xs border border-[var(--theme-border)] rounded-xl overflow-hidden">
          <thead className="bg-[var(--theme-card)] text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
            <tr>
              <th scope="col" className="p-3">Dimension</th>
              <th scope="col" className="p-3 text-sky-300">Tier 1: Home-Lab All-in-One</th>
              <th scope="col" className="p-3 text-emerald-300">Tier 2: Midrange Cluster</th>
              <th scope="col" className="p-3 text-amber-300">Tier 3: Production Data Center HA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
            <tr className="hover:bg-[var(--theme-card)]/30">
              <td className="p-3 font-semibold">Perimeter UKI</td>
              <td className="p-3">1 virtual UKI (<code className="font-mono text-sky-300">zeus</code> VM, 256 MiB RAM)</td>
              <td className="p-3">1 virtual UKI (<code className="font-mono text-sky-300">zeus</code> VM on Host 1)</td>
              <td className="p-3">2 bare-metal UKIs (<code className="font-mono text-sky-300">zeus-01</code> + <code className="font-mono text-sky-300">zeus-02</code>)</td>
            </tr>
            <tr className="hover:bg-[var(--theme-card)]/30">
              <td className="p-3 font-semibold">Control Master(s)</td>
              <td className="p-3">Same host (<code className="font-mono text-emerald-300">ichabod</code>, <code className="font-mono">10.11.5.2</code>)</td>
              <td className="p-3">1 dedicated host (<code className="font-mono text-emerald-300">ichabod</code>, <code className="font-mono">10.11.5.2</code>)</td>
              <td className="p-3">2 HA masters (<code className="font-mono">10.11.5.11/.12</code>, VIP <code className="font-mono">10.11.5.2</code>)</td>
            </tr>
            <tr className="hover:bg-[var(--theme-card)]/30">
              <td className="p-3 font-semibold">Immutable Vault</td>
              <td className="p-3">Local ZFS snapshots</td>
              <td className="p-3">1 Vault host (<code className="font-mono text-amber-300">vault-01</code>, <code className="font-mono">10.11.5.20:8333</code>)</td>
              <td className="p-3">1 VLAN-isolated Vault (<code className="font-mono text-amber-300">10.11.30.20:8333</code>)</td>
            </tr>
            <tr className="hover:bg-[var(--theme-card)]/30">
              <td className="p-3 font-semibold">K3s &amp; Storage Nodes</td>
              <td className="p-3">Single-node ZFS + K3s on host</td>
              <td className="p-3">3+ <code className="font-mono">k3s-store-*</code> hosts (WireGuard + ZFS/Mayastor)</td>
              <td className="p-3">N multi-rack K3s + NVMe-oF Mayastor &amp; ZFS hosts</td>
            </tr>
            <tr className="hover:bg-[var(--theme-card)]/30">
              <td className="p-3 font-semibold">Failover Model</td>
              <td className="p-3">Keepalived <code className="font-mono">VI_LAN_EDGE_FAILOVER</code> watches <code className="font-mono">zeus</code></td>
              <td className="p-3">Host VRRP watches <code className="font-mono">zeus</code>; multi-node K3s pods reschedule</td>
              <td className="p-3">Dual-tier HA: Edge UKI VRRP + 6-plane Master HA</td>
            </tr>
            <tr className="hover:bg-[var(--theme-card)]/30">
              <td className="p-3 font-semibold">NICs per Host</td>
              <td className="p-3">2+ GbE/2.5GbE (<code className="font-mono">enp2s0</code> WAN, <code className="font-mono">enp3s0</code> LAN)</td>
              <td className="p-3">2+ GbE/10GbE on control; 1–2x 10GbE on compute/vault</td>
              <td className="p-3">Dual 10/25G SFP+ trunks + 1x P2P sync NIC on Masters</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function HomelabPacketFlowSvg() {
  return (
    <div className="my-6 p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-semibold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-4 h-4 text-sky-400" /> Home-Lab Single-Host L2/L3 Bridge &amp; Packet Flow
        </span>
        <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">
          zeus (10.11.5.3) + VIP (10.11.5.1) + ichabod (10.11.5.2)
        </span>
      </div>
      <div tabIndex={0} role="region" aria-label="Home-lab packet flow architecture diagram" className="overflow-x-auto">
        <svg
          viewBox="0 0 920 340"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-label="Home-lab all-in-one Axonwall bridge and Hosted Edge UKI topology diagram"
        >
          <title>Home-Lab All-in-One L2/L3 Packet Flow</title>
          <desc>
            WAN traffic from ISP fiber arrives on enp2s0, crosses host-isolated bridge br-wan into QEMU VM 100 (zeus, 10.11.5.3 / VIP 10.11.5.1), exits tap-edge-lan onto br-lan with L2 nftables accept ahead of scoped flowtable, and serves host ichabod (10.11.5.2) plus physical LAN clients on enp3s0.
          </desc>

          <defs>
            <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>

          {/* Outer Chassis Frame */}
          <rect x="200" y="16" width="510" height="308" rx="14" fill="#0b1220" stroke="#334155" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="216" y="38" fill="#94a3b8" fontSize="11" fontFamily="monospace" fontWeight="bold">
            SINGLE PHYSICAL SERVER: ichabod (KVM + ZFS + K3s + NGFW Controller)
          </text>

          {/* ISP */}
          <rect x="16" y="88" width="144" height="72" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="88" y="114" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="sans-serif">ISP / Fiber ONT</text>
          <text x="88" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">Untrusted WAN</text>
          <text x="88" y="147" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">DHCPv4 + IPv6 PD /56</text>

          {/* br-wan */}
          <rect x="220" y="54" width="135" height="140" rx="10" fill="#0f172a" stroke="#0284c7" strokeWidth="1.5" />
          <text x="287" y="76" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">br-wan</text>
          <text x="287" y="94" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">enp2s0 (alt MAC)</text>
          <text x="287" y="110" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">&lt;-&gt; tap-edge-wan</text>
          <rect x="232" y="122" width="110" height="58" rx="6" fill="#082f49" stroke="#0ea5e9" strokeWidth="1" />
          <text x="287" y="139" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="bold" fontFamily="monospace">axonwall_wan</text>
          <text x="287" y="154" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace">Host L3 Disabled</text>
          <text x="287" y="168" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace">0 Host Exposure</text>

          {/* zeus VM */}
          <rect x="385" y="54" width="160" height="140" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
          <text x="465" y="76" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold" fontFamily="sans-serif">zeus (VM 100 UKI)</text>
          <text x="465" y="93" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">PID 1: axonwall-satellite</text>
          <text x="465" y="112" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">eth0: WAN IP (DHCP)</text>
          <text x="465" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">eth1: 10.11.5.3/24 (Mgmt)</text>
          <text x="465" y="144" textAnchor="middle" fill="#10b981" fontSize="9.5" fontWeight="bold" fontFamily="monospace">VIP: 10.11.5.1/24 (GW)</text>
          <text x="465" y="164" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">0 shells | CONFIG_MODULES=n</text>
          <text x="465" y="179" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">256 MiB RAM | DNAT + NAT</text>

          {/* br-lan */}
          <rect x="575" y="54" width="118" height="140" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <text x="634" y="76" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">br-lan</text>
          <text x="634" y="94" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">tap-edge-lan</text>
          <text x="634" y="110" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">&lt;-&gt; enp3s0</text>
          <rect x="585" y="122" width="98" height="58" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
          <text x="634" y="139" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="bold" fontFamily="monospace">br-lan L2 Rule</text>
          <text x="634" y="153" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontFamily="monospace">Before ft_fastpath</text>
          <text x="634" y="167" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontFamily="monospace">Zero K3s drop</text>

          {/* Host Control Stack (ichabod) */}
          <rect x="220" y="216" width="473" height="92" rx="10" fill="#064e3b" fillOpacity="0.45" stroke="#10b981" strokeWidth="1.5" />
          <text x="236" y="238" fill="#34d399" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            Host Services &amp; Control Plane: ichabod (10.11.5.2/24 on br-lan, GW 10.11.5.1)
          </text>
          <text x="236" y="257" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
            • mTLS Hub (:2966/ws/satellite) + Web Console (:3000/:443) + Unbound DNS + Kea DHCPv4
          </text>
          <text x="236" y="274" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
            • OpenZFS NAS + Single-Node K3s + Vigilante SOC + WireGuard / OpenVPN Servers
          </text>
          <text x="236" y="292" fill="#fbbf24" fontSize="10" fontFamily="monospace">
            • Keepalived VI_LAN_EDGE_FAILOVER: tracks zeus (10.11.5.3); claims 10.11.5.1 only if down
          </text>

          {/* LAN Switch */}
          <rect x="752" y="88" width="152" height="72" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <text x="828" y="114" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="sans-serif">LAN Switch</text>
          <text x="828" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">10.11.5.0/24</text>
          <text x="828" y="147" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Workstations / Wi-Fi / IoT</text>

          {/* Flow Arrows */}
          <line x1="160" y1="124" x2="216" y2="124" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
          <line x1="355" y1="124" x2="381" y2="124" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
          <line x1="545" y1="124" x2="571" y2="124" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-emerald)" />
          <line x1="693" y1="124" x2="748" y2="124" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-emerald)" />
          <line x1="634" y1="194" x2="634" y2="212" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-emerald)" />
          <line x1="465" y1="216" x2="465" y2="198" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow-amber)" />
          <text x="473" y="209" fill="#fbbf24" fontSize="9" fontFamily="monospace">wss://:2966 mTLS</text>
        </svg>
      </div>
    </div>
  );
}

export function MidrangeArchitectureSvg() {
  return (
    <div className="my-6 p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-semibold text-[var(--theme-text)] flex items-center gap-2">
          <Server className="w-4 h-4 text-emerald-400" /> Midrange Topology: Config + Virtual UKI + Immutable Vault + K3s/Storage Fleet
        </span>
        <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">
          3 Physical Fault Domains • S3 Compliance WORM
        </span>
      </div>
      <div tabIndex={0} role="region" aria-label="Midrange multi-host Axonwall architecture diagram" className="overflow-x-auto">
        <svg
          viewBox="0 0 920 380"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-label="Midrange Axonwall architecture showing primary config host with virtual UKI zeus, vault backup server, and multiple K3s storage hosts"
        >
          <title>Midrange Cluster Architecture</title>
          <desc>
            Host 1 (ichabod, 10.11.5.2) hosts virtual UKI zeus (10.11.5.3 / 10.11.5.1 VIP) and acts as config, DNS/DHCP, OpenLDAP, VPN, and tainted K3s server. The core switch connects to Host 2 (vault-01, 10.11.5.20:8333 with 30-day S3 Object Lock Compliance WORM) and Hosts 3..N (k3s-store-01..03+, 10.11.5.31..3N with ZFS-LocalPV and Mayastor).
          </desc>

          {/* ISP */}
          <rect x="20" y="34" width="120" height="68" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="80" y="62" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="sans-serif">ISP WAN</text>
          <text x="80" y="80" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">Fiber / Dual-Stack</text>

          {/* Host 1: ichabod + zeus */}
          <rect x="175" y="18" width="320" height="170" rx="12" fill="#0b1220" stroke="#10b981" strokeWidth="1.5" />
          <text x="190" y="39" fill="#34d399" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            Host 1: ichabod (10.11.5.2) — Control + vUKI
          </text>
          <rect x="190" y="48" width="290" height="58" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="202" y="67" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="sans-serif">zeus (Hosted Edge UKI VM 100)</text>
          <text x="202" y="83" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">eth0 WAN (DHCP) | eth1 10.11.5.3 + VIP 10.11.5.1</text>
          <text x="202" y="97" fill="#7dd3fc" fontSize="9" fontFamily="monospace">All external NAT / WAN filtering terminated in RAM</text>

          <rect x="190" y="114" width="290" height="62" rx="8" fill="#064e3b" fillOpacity="0.55" stroke="#10b981" strokeWidth="1" />
          <text x="202" y="133" fill="#d1fae5" fontSize="10" fontWeight="bold" fontFamily="monospace">
            Config Master, OpenLDAP, DNS/DHCP, VPN, K3s Server
          </text>
          <text x="202" y="149" fill="#a7f3d0" fontSize="9" fontFamily="monospace">
            Taint: CriticalAddonsOnly=true:NoSchedule (zero app pods)
          </text>
          <text x="202" y="164" fill="#a7f3d0" fontSize="9" fontFamily="monospace">
            Pushes config to zeus over wss://10.11.5.2:2966 (mTLS)
          </text>

          {/* Core Switch */}
          <rect x="545" y="64" width="350" height="72" rx="10" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="720" y="92" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Core Managed Switch (10GbE / 2.5GbE)</text>
          <text x="720" y="110" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">VLAN 10 LAN (10.11.5.0/24) + Storage/K3s VLAN Option</text>

          {/* Host 2: Immutable Vault */}
          <rect x="20" y="224" width="320" height="136" rx="12" fill="#1c1408" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="36" y="247" fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
            Host 2: vault-01 (10.11.5.20) — Vault Edition
          </text>
          <text x="36" y="266" fill="#fde68a" fontSize="10" fontFamily="monospace">• SeaweedFS 4.48 S3 + Object Lock Compliance (30d)</text>
          <text x="36" y="283" fill="#e2e8f0" fontSize="10" fontFamily="monospace">• ZFS pool: vaultdata | TCP 8333 (S3 TLS) + TCP 22 only</text>
          <text x="36" y="300" fill="#e2e8f0" fontSize="10" fontFamily="monospace">• Write-only backup-writer key (403 on DeleteObject)</text>
          <text x="36" y="317" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">• Receives Kopia / Restic / Etcd / ZFS snapshots</text>
          <text x="36" y="336" fill="#fbbf24" fontSize="9.5" fontWeight="bold" fontFamily="monospace">Zero UI / Zero K3s / Separate Admin Domain</text>

          {/* Hosts 3..N: K3s & Storage Fleet */}
          <rect x="375" y="224" width="520" height="136" rx="12" fill="#0b1220" stroke="#10b981" strokeWidth="1.5" />
          <text x="392" y="247" fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
            Hosts 3..N: k3s-store-01 .. k3s-store-0N (10.11.5.31 – 10.11.5.3N)
          </text>

          {[
            { x: 392, name: 'k3s-store-01', ip: '10.11.5.31' },
            { x: 560, name: 'k3s-store-02', ip: '10.11.5.32' },
            { x: 728, name: 'k3s-store-0N', ip: '10.11.5.3N' },
          ].map((n) => (
            <g key={n.name}>
              <rect x={n.x} y="258" width="152" height="86" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
              <text x={n.x + 76} y="278" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="bold" fontFamily="monospace">{n.name}</text>
              <text x={n.x + 76} y="294" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">{n.ip}</text>
              <text x={n.x + 76} y="311" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">K3s Worker / Agent</text>
              <text x={n.x + 76} y="325" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace">ZFS + OpenEBS NVMe</text>
            </g>
          ))}

          {/* Wiring */}
          <line x1="140" y1="68" x2="188" y2="68" stroke="#38bdf8" strokeWidth="2" />
          <line x1="495" y1="100" x2="545" y2="100" stroke="#10b981" strokeWidth="2" />
          <line x1="650" y1="136" x2="180" y2="224" stroke="#f59e0b" strokeWidth="2" />
          <text x="395" y="205" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">TCP 8333 S3 PutOnly (mTLS CA pinned)</text>
          <line x1="720" y1="136" x2="640" y2="224" stroke="#10b981" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

export function DatacenterHaArchitectureSvg() {
  return (
    <div className="my-6 p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-semibold text-[var(--theme-text)] flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 text-amber-400" /> Production Data Center: Dual Bare-Metal UKI HA + Dual Master HA + Isolated Vault + K3s/Storage
        </span>
        <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">
          4 Fault-Isolated Security Zones
        </span>
      </div>
      <div tabIndex={0} role="region" aria-label="Production data center 4-zone HA architecture diagram" className="overflow-x-auto">
        <svg
          viewBox="0 0 940 470"
          className="w-full min-w-[720px] h-auto"
          role="img"
          aria-label="Production data center Axonwall HA diagram with two bare-metal edge UKIs, two HA configuration masters, one isolated vault, and many K3s storage hosts"
        >
          <title>Production Data Center 4-Zone HA Architecture</title>
          <desc>
            Zone 1 perimeter has dual bare-metal UKIs zeus-01 (10.11.5.3 Active) and zeus-02 (10.11.5.4 Standby) sharing WAN MAC on VLAN 4000 and LAN Gateway VIP 10.11.5.1/24. Zone 2 behind the firewalls has two Axonwall Configuration Masters (10.11.5.11 and 10.11.5.12) sharing Hub VIP 10.11.5.2/24 and synced over 10.0.99.1/30 to 10.0.99.2/30. Zone 3 hosts VLAN-isolated Vault (10.11.30.20:8333). Zone 4 hosts multi-node K3s control/worker and NVMe-oF Mayastor/ZFS storage cluster (10.11.20.31..3M).
          </desc>

          {/* ZONE 1: Perimeter Bare-Metal UKIs */}
          <rect x="20" y="14" width="900" height="106" rx="12" fill="#082f49" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="36" y="34" fill="#38bdf8" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            ZONE 1: UNTRUSTED PERIMETER — Dual Bare-Metal Edge UKIs in Active/Standby HA (VLAN 4000 WAN Transit | Shared LAN VIP 10.11.5.1/24)
          </text>

          <rect x="44" y="44" width="375" height="64" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="58" y="63" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">zeus-01 (Bare-Metal 1U — ACTIVE)</text>
          <text x="58" y="79" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">10G/25G SFP+ (ixgbe/i40e) | Mgmt: 10.11.5.3 | VIP: 10.11.5.1</text>
          <text x="58" y="95" fill="#7dd3fc" fontSize="9" fontFamily="monospace">Zero shells, CONFIG_MODULES=n, KEXEC_SIG_FORCE=y</text>

          <rect x="520" y="44" width="375" height="64" rx="8" fill="#0f172a" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="534" y="63" fill="#e2e8f0" fontSize="11" fontWeight="bold" fontFamily="monospace">zeus-02 (Bare-Metal 1U — STANDBY)</text>
          <text x="534" y="79" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Identical UKI | Mgmt: 10.11.5.4 | WAN Fenced until Active</text>
          <text x="534" y="95" fill="#7dd3fc" fontSize="9" fontFamily="monospace">Adopts Shared WAN MAC + 10.11.5.1 VIP in &lt; 1s on failover</text>

          <line x1="419" y1="76" x2="520" y2="76" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="469" y="69" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="monospace">VLAN 4001</text>
          <text x="469" y="91" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="monospace">Edge VRRP Sync</text>

          {/* ZONE 2: Dual HA Configuration Masters Behind Firewall */}
          <rect x="20" y="142" width="900" height="122" rx="12" fill="#064e3b" fillOpacity="0.32" stroke="#10b981" strokeWidth="1.5" />
          <text x="36" y="162" fill="#34d399" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            ZONE 2: INTERNAL CONTROL PLANE — Dual Full Axonwall Configuration Masters in HA (Behind zeus, No WAN Exposure | Hub VIP 10.11.5.2/24)
          </text>

          <rect x="44" y="174" width="350" height="78" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <text x="58" y="193" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">axonwall-master-01 (MASTER — 10.11.5.11)</text>
          <text x="58" y="209" fill="#a7f3d0" fontSize="9.5" fontFamily="monospace">Holds VIP 10.11.5.2 (:2966 mTLS Hub, :443 UI, :636 LDAPS)</text>
          <text x="58" y="224" fill="#94a3b8" fontSize="9" fontFamily="monospace">OpenLDAP ServerID 1 | Kea HA Primary | ZFS RW</text>
          <text x="58" y="239" fill="#94a3b8" fontSize="9" fontFamily="monospace">ha-sync NIC: 10.0.99.1/30</text>

          <rect x="546" y="174" width="350" height="78" rx="8" fill="#0f172a" stroke="#059669" strokeWidth="1.5" />
          <text x="560" y="193" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">axonwall-master-02 (BACKUP — 10.11.5.12)</text>
          <text x="560" y="209" fill="#a7f3d0" fontSize="9.5" fontFamily="monospace">Hot Standby Control Plane + ZFS RO + SQLite Sync</text>
          <text x="560" y="224" fill="#94a3b8" fontSize="9" fontFamily="monospace">OpenLDAP ServerID 2 | Kea HA Standby | Chrony Peer</text>
          <text x="560" y="239" fill="#94a3b8" fontSize="9" fontFamily="monospace">ha-sync NIC: 10.0.99.2/30</text>

          <line x1="394" y1="213" x2="546" y2="213" stroke="#10b981" strokeWidth="2.5" />
          <text x="470" y="203" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="bold" fontFamily="monospace">P2P Sync (9876 mTLS)</text>
          <text x="470" y="228" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace">Keepalived + conntrackd 3780</text>
          <text x="470" y="241" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace">syncrepl + ZFS Send + Kea HA</text>

          {/* Connections Zone 1 <-> Zone 2 */}
          <line x1="225" y1="108" x2="225" y2="174" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="710" y1="108" x2="710" y2="174" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="234" y="135" fill="#7dd3fc" fontSize="9" fontFamily="monospace">wss://10.11.5.2:2966 mTLS</text>
          <text x="719" y="135" fill="#7dd3fc" fontSize="9" fontFamily="monospace">wss://10.11.5.2:2966 mTLS</text>

          {/* ZONE 3: Isolated WORM Vault */}
          <rect x="20" y="290" width="335" height="164" rx="12" fill="#1c1408" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="36" y="313" fill="#fbbf24" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            ZONE 3: IMMUTABLE BACKUP VAULT (VLAN 30)
          </text>
          <text x="36" y="333" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">
            vault-01 (10.11.30.20:8333)
          </text>
          <text x="36" y="353" fill="#fde68a" fontSize="9.5" fontFamily="monospace">• Axonwall Vault Edition (Zero Web UI / Zero K3s)</text>
          <text x="36" y="370" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">• SeaweedFS 4.48 + Object Lock COMPLIANCE (30d+)</text>
          <text x="36" y="387" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">• Firewall allows ONLY TCP 8333 from backup jobs</text>
          <text x="36" y="404" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">• SSH (TCP 22) restricted to Bastion/OOB IPMI Mgmt</text>
          <text x="36" y="424" fill="#fbbf24" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            Ransomware / Root on Backup Client = 403 Denied
          </text>

          {/* ZONE 4: Multi-Rack K3s + Storage Fleet */}
          <rect x="378" y="290" width="542" height="164" rx="12" fill="#0b1220" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="394" y="313" fill="#38bdf8" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            ZONE 4: COMPUTE &amp; STORAGE FABRIC (VLAN 20: 10.11.20.0/24 — Multi-Rack K3s + NVMe-oF)
          </text>

          {[
            { x: 394, label: 'k3s-cp-01..03', ip: '10.11.20.11–13', desc: 'HA Embedded Etcd' },
            { x: 566, label: 'k3s-store-01..04', ip: '10.11.20.31–34', desc: 'OpenEBS Mayastor 3x' },
            { x: 738, label: 'zfs-store-05..0M', ip: '10.11.20.41–4M', desc: 'ZFS-LocalPV + Vigilante' },
          ].map((box) => (
            <g key={box.label}>
              <rect x={box.x} y="326" width="160" height="82" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
              <text x={box.x + 80} y="346" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="bold" fontFamily="monospace">{box.label}</text>
              <text x={box.x + 80} y="364" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">{box.ip}</text>
              <text x={box.x + 80} y="382" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">{box.desc}</text>
              <text x={box.x + 80} y="397" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="monospace">Barebones K3s+Storage</text>
            </g>
          ))}

          <text x="394" y="432" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
            • Enrolled to Masters via WireGuard Flannel + OpenLDAP SSO + VOW Argo CD GitOps
          </text>

          {/* Connections to Zone 3 & Zone 4 */}
          <line x1="210" y1="264" x2="185" y2="290" stroke="#f59e0b" strokeWidth="2" />
          <line x1="650" y1="264" x2="650" y2="290" stroke="#10b981" strokeWidth="2" />
          <line x1="355" y1="370" x2="378" y2="370" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
        </svg>
      </div>
    </div>
  );
}
