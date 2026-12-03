'use client';

import React from 'react';
import { Network, Layers, Compass, CheckCircle2, ArrowRight, ShieldCheck, Activity } from 'lucide-react';

const ASSIGNED_INTERFACES = [
  { name: 'WAN', dev: 'eth0', ip: '198.51.100.22/24 (DHCP Gateway)', role: 'Internet Uplink', mac: '52:54:00:1a:2b:01', speed: '10,000 Mbps Full', mtu: 1500, status: 'UP' },
  { name: 'LAN', dev: 'eth1', ip: '192.168.100.1/24 (Static)', role: 'Authoritative DHCP', mac: '52:54:00:1a:2b:02', speed: '1,000 Mbps Full', mtu: 1500, status: 'UP' },
  { name: 'OPT1', dev: 'eth2', ip: '10.0.50.45/24 (DHCP Client)', role: 'Non-Authoritative Attached', mac: '52:54:00:1a:2b:03', speed: '1,000 Mbps Full', mtu: 1500, status: 'UP' },
  { name: 'OPT2', dev: 'eth3', ip: '172.16.20.10/24 (Static)', role: 'Non-Authoritative Attached', mac: '52:54:00:1a:2b:04', speed: '1,000 Mbps Full', mtu: 1500, status: 'UP' },
  { name: 'WG0', dev: 'wg0', ip: '10.10.0.1/24 (WireGuard)', role: 'Crypto Tunnel', mac: 'Virtual Mesh', speed: 'Line-Rate', mtu: 1420, status: 'UP' },
];

export function InterfacesView() {
  const upCount = ASSIGNED_INTERFACES.filter((nic) => nic.status === 'UP').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
          <Network className="w-6 h-6 text-[var(--theme-accent)]" />
          <span>Interfaces & Gateway Topologies</span>
        </h1>
        <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
          Hardware NIC binding, 802.1Q VLAN trunking, and Multi-WAN failover routing groups.
        </p>
      </div>

      {/* Interface Assignments Table */}
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[var(--theme-border)] flex items-center justify-between">
          <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--theme-accent)]" />
            <span>Assigned Network Interfaces</span>
          </h3>
          <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
            {upCount} / {ASSIGNED_INTERFACES.length} Link Up
          </span>
        </div>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Assigned network interfaces table">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">Assigned network interfaces</caption>
            <thead className="bg-[color-mix(in_srgb,var(--theme-bg)_70%,transparent)] border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th scope="col" className="p-3 pl-4">Logical Interface</th>
                <th scope="col" className="p-3">Physical Device</th>
                <th scope="col" className="p-3">IP Assignment</th>
                <th scope="col" className="p-3">MAC Address</th>
                <th scope="col" className="p-3">Link Speed</th>
                <th scope="col" className="p-3">MTU</th>
                <th scope="col" className="p-3 pr-4">Carrier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)] font-mono text-[var(--theme-text)]">
              {ASSIGNED_INTERFACES.map((nic) => (
                <tr key={nic.name} className="hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)]">
                  <td className="p-3 pl-4 font-bold text-[var(--theme-text)] font-sans flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)]" />
                    {nic.name}
                  </td>
                  <td className="p-3 text-cyan-400">{nic.dev}</td>
                  <td className="p-3 font-semibold text-[var(--theme-text)]">
                    <div>{nic.ip}</div>
                    <div className="text-[10px] text-[var(--theme-text-muted)] font-sans">{nic.role}</div>
                  </td>
                  <td className="p-3 text-[var(--theme-text-muted)]">{nic.mac}</td>
                  <td className="p-3 text-[var(--theme-text)] font-sans">{nic.speed}</td>
                  <td className="p-3 text-[var(--theme-text-muted)]">{nic.mtu}</td>
                  <td className="p-3 pr-4">
                    <span className="px-2 py-0.5 rounded-full bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] text-[10px] font-sans font-bold border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]">
                      {nic.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-WAN Gateway Failover Monitor */}
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[var(--theme-accent)]" />
            <h3 className="font-semibold text-sm text-[var(--theme-text)]">Multi-WAN Tier Failover Engine (dpinger)</h3>
          </div>
          <span className="text-xs font-mono text-[var(--theme-text-muted)]">Policy Group: GATEWAY_FAILOVER_GROUP</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[var(--theme-text)]">Tier 1: Primary Fiber WAN</span>
              <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] text-[10px] font-mono font-bold uppercase">
                Active Master
              </span>
            </div>
            <div className="text-xs text-[var(--theme-text-muted)] font-mono">Gateway: 198.51.100.1 • Interface: eth0</div>
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="bg-[var(--theme-card)] p-2 rounded">
                <span className="text-[var(--theme-text-muted)] block text-[10px]">RTT</span>
                <span className="text-[var(--theme-accent)] font-bold">4.2 ms</span>
              </div>
              <div className="bg-[var(--theme-card)] p-2 rounded">
                <span className="text-[var(--theme-text-muted)] block text-[10px]">RTTD</span>
                <span className="text-[var(--theme-text)] font-bold">0.8 ms</span>
              </div>
              <div className="bg-[var(--theme-card)] p-2 rounded">
                <span className="text-[var(--theme-text-muted)] block text-[10px]">Loss</span>
                <span className="text-[var(--theme-accent)] font-bold">0.0%</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] border border-[var(--theme-border)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[var(--theme-text)]">Tier 2: Cellular 5G Backup</span>
              <span className="px-2 py-0.5 rounded bg-[var(--theme-card)] text-[var(--theme-text-muted)] text-[10px] font-mono font-bold uppercase">
                Hot Standby
              </span>
            </div>
            <div className="text-xs text-[var(--theme-text-muted)] font-mono">Gateway: 192.0.2.1 • Interface: wwan0</div>
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="bg-[var(--theme-card)] p-2 rounded">
                <span className="text-[var(--theme-text-muted)] block text-[10px]">RTT</span>
                <span className="text-cyan-400 font-bold">24.1 ms</span>
              </div>
              <div className="bg-[var(--theme-card)] p-2 rounded">
                <span className="text-[var(--theme-text-muted)] block text-[10px]">RTTD</span>
                <span className="text-[var(--theme-text)] font-bold">3.2 ms</span>
              </div>
              <div className="bg-[var(--theme-card)] p-2 rounded">
                <span className="text-[var(--theme-text-muted)] block text-[10px]">Loss</span>
                <span className="text-[var(--theme-accent)] font-bold">0.0%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
