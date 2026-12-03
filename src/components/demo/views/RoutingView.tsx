'use client';

import React, { useState, useRef } from 'react';
import {
  Route,
  Compass,
  Activity,
  Plus,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Zap,
  Network,
  Layers,
  RefreshCw,
} from 'lucide-react';

interface StaticRouteItem {
  id: string;
  network: string;
  gateway: string;
  iface: string;
  metric: number;
  description: string;
  enabled: boolean;
}

const INITIAL_STATIC_ROUTES: StaticRouteItem[] = [
  {
    id: 'sr-1',
    network: '10.20.0.0/16',
    gateway: '192.168.100.254',
    iface: 'LAN (eth1)',
    metric: 10,
    description: 'Internal Campus Core L3 Switch Subnets',
    enabled: true,
  },
  {
    id: 'sr-2',
    network: '172.16.0.0/12',
    gateway: '10.10.0.2',
    iface: 'WG0 (wg0)',
    metric: 20,
    description: 'Remote Cloud VPC Transit over PQ-WireGuard',
    enabled: true,
  },
  {
    id: 'sr-3',
    network: '10.99.0.0/24',
    gateway: '10.0.50.254',
    iface: 'OPT1 (eth2)',
    metric: 30,
    description: 'Isolated Engineering Lab & Telemetry Segment',
    enabled: true,
  },
];

export function RoutingView() {
  const [activeTab, setActiveTab] = useState<'sdwan' | 'static' | 'frr'>('sdwan');
  const [simulateWanDown, setSimulateWanDown] = useState(false);
  const [staticRoutes, setStaticRoutes] = useState<StaticRouteItem[]>(INITIAL_STATIC_ROUTES);

  // Add Static Route form state
  const [newNet, setNewNet] = useState('');
  const [newGw, setNewGw] = useState('');
  const [newIface, setNewIface] = useState('LAN (eth1)');
  const [newDesc, setNewDesc] = useState('');

  const ROUTING_TABS = ['sdwan', 'static', 'frr'] as const;
  const routingTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleRoutingTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % ROUTING_TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + ROUTING_TABS.length) % ROUTING_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = ROUTING_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActiveTab(ROUTING_TABS[next]);
    routingTabRefs.current[next]?.focus();
  };

  const handleAddRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNet.trim() || !newGw.trim()) return;
    setStaticRoutes((prev) => [
      ...prev,
      {
        id: `sr-${Date.now()}`,
        network: newNet.trim(),
        gateway: newGw.trim(),
        iface: newIface,
        metric: 25,
        description: newDesc.trim() || 'Custom Static Route',
        enabled: true,
      },
    ]);
    setNewNet('');
    setNewGw('');
    setNewDesc('');
  };

  const toggleRoute = (id: string) => {
    setStaticRoutes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
            <Route className="w-6 h-6 text-[var(--theme-accent)]" />
            <span>Routing, Multi-WAN SD-WAN &amp; FRRouting</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
            Sub-second gateway SLA probing, connection-pinned ECMP load balancing, static FIB routes, and BGP / OSPFv2 / BFD dynamic routing (`routing.yaml`).
          </p>
        </div>

        <button
          onClick={() => setSimulateWanDown((prev) => !prev)}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors border self-start sm:self-auto ${
            simulateWanDown
              ? 'bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] border-[var(--theme-accent)]'
              : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border-amber-500/40'
          } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{simulateWanDown ? 'Restore Primary Fiber WAN' : 'Simulate Primary WAN Link Loss'}</span>
        </button>
      </div>

      {/* Sub Tabs */}
      <div
        role="tablist"
        aria-label="Routing sections"
        className="flex border-b border-[var(--theme-border)] space-x-6 text-xs font-semibold overflow-x-auto"
      >
        {(
          [
            { key: 'sdwan', label: 'Multi-WAN Gateways & ECMP Groups', Icon: Compass },
            { key: 'static', label: `Static Routes (${staticRoutes.length})`, Icon: Layers },
            { key: 'frr', label: 'FRRouting (BGP / OSPFv2 / BFD)', Icon: Network },
          ] as const
        ).map(({ key, label, Icon }, i) => (
          <button
            key={key}
            ref={(el) => {
              routingTabRefs.current[i] = el;
            }}
            role="tab"
            id={`routing-tab-${key}`}
            aria-selected={activeTab === key}
            aria-controls={`routing-panel-${key}`}
            tabIndex={activeTab === key ? 0 : -1}
            onClick={() => setActiveTab(key)}
            onKeyDown={(e) => handleRoutingTabKeyDown(e, i)}
            className={`pb-3 flex items-center gap-2 transition-colors border-b-2 whitespace-nowrap ${
              activeTab === key
                ? 'border-[var(--theme-accent)] text-[var(--theme-accent)]'
                : 'border-transparent text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
            } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: MULTI-WAN & SD-WAN */}
      {activeTab === 'sdwan' && (
        <div role="tabpanel" id="routing-panel-sdwan" aria-labelledby="routing-tab-sdwan" tabIndex={0} className="space-y-6">
          {simulateWanDown && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-200 text-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>
                  <strong>Failover Triggered:</strong> Primary Fiber (`eth0` &rarr; `198.51.100.1`) exceeded 20% packet loss SLA. Promoted <strong>Tier 2 Business Cable (`eth2`)</strong> to Active Master in 420ms and flushed stale WAN conntrack states.
                </span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 whitespace-nowrap">
                TIER 2 PROMOTED
              </span>
            </div>
          )}

          {/* Gateway Health Probers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Gateway 1 */}
            <div
              className={`p-4 rounded-xl bg-[var(--theme-card)] border space-y-3 ${
                simulateWanDown ? 'border-red-500/40' : 'border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-sm text-[var(--theme-text)] block">GW_WAN_FIBER</span>
                  <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">eth0 • 198.51.100.1 (Probe: 1.1.1.1)</span>
                </div>
                {simulateWanDown ? (
                  <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> SLA Down
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Tier 1 Master
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">RTT</span>
                  <span className={simulateWanDown ? 'text-red-400 font-bold' : 'text-[var(--theme-accent)] font-bold'}>
                    {simulateWanDown ? 'TIMEOUT' : '4.1 ms'}
                  </span>
                </div>
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">Jitter</span>
                  <span className="text-[var(--theme-text)] font-bold">{simulateWanDown ? '—' : '0.7 ms'}</span>
                </div>
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">Loss</span>
                  <span className={simulateWanDown ? 'text-red-400 font-bold' : 'text-[var(--theme-accent)] font-bold'}>
                    {simulateWanDown ? '100.0%' : '0.0%'}
                  </span>
                </div>
              </div>
            </div>

            {/* Gateway 2 */}
            <div
              className={`p-4 rounded-xl bg-[var(--theme-card)] border space-y-3 ${
                simulateWanDown ? 'border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)]' : 'border-[var(--theme-border)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-sm text-[var(--theme-text)] block">GW_OPT1_CABLE</span>
                  <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">eth2 • 10.0.50.1 (Probe: 9.9.9.9)</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    simulateWanDown
                      ? 'bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]'
                      : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                  }`}
                >
                  {simulateWanDown ? 'Promoted Master' : 'Tier 2 / ECMP w=1'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">RTT</span>
                  <span className="text-cyan-400 font-bold">11.8 ms</span>
                </div>
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">Jitter</span>
                  <span className="text-[var(--theme-text)] font-bold">1.9 ms</span>
                </div>
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">Loss</span>
                  <span className="text-[var(--theme-accent)] font-bold">0.0%</span>
                </div>
              </div>
            </div>

            {/* Gateway 3 */}
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-sm text-[var(--theme-text)] block">GW_5G_BACKUP</span>
                  <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">wwan0 • 192.0.2.1 (Probe: 8.8.8.8)</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[var(--theme-card)] text-[var(--theme-text)] text-[10px] font-mono font-bold uppercase">
                  Tier 3 Standby
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">RTT</span>
                  <span className="text-amber-300 font-bold">26.4 ms</span>
                </div>
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">Jitter</span>
                  <span className="text-[var(--theme-text)] font-bold">3.4 ms</span>
                </div>
                <div className="bg-[var(--theme-bg)] p-2 rounded border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block text-[10px]">Loss</span>
                  <span className="text-[var(--theme-accent)] font-bold">0.0%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Policy Routing Groups */}
          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[var(--theme-accent)]" />
                <span>SD-WAN Gateway Groups &amp; Kernel FIB Multipath</span>
              </h3>
              <span className="text-xs font-mono text-[var(--theme-text-muted)]">Sticky Conntrack Mark: 0x101 / 0x102</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[var(--theme-accent)]">WAN_FAILOVER_TIERED</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-card)] text-[var(--theme-text)]">
                    Trigger: Loss &gt; 20% or RTT &gt; 250ms
                  </span>
                </div>
                <p className="text-[var(--theme-text-muted)]">
                  Deterministic priority failover for VoIP, WireGuard VPN endpoints, and deterministic TLS sessions.
                </p>
                <div className="font-mono text-[11px] text-[var(--theme-text)] pt-1">
                  Active Egress: <strong className="text-[var(--theme-text)]">{simulateWanDown ? 'GW_OPT1_CABLE (eth2)' : 'GW_WAN_FIBER (eth0)'}</strong>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-cyan-400">SDWAN_ECMP_BALANCE</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-card)] text-[var(--theme-text)]">
                    Weighted ECMP (3 : 1)
                  </span>
                </div>
                <p className="text-[var(--theme-text-muted)]">
                  Flow-hashed multipath load balancing (`fib_multipath_hash_policy=1`) pinning TCP/QUIC flows via `ct mark`.
                </p>
                <div className="font-mono text-[11px] text-[var(--theme-text)] pt-1">
                  Active Weights: <strong className="text-[var(--theme-text)]">{simulateWanDown ? 'eth2 (100%)' : 'eth0 (75% / w=3) + eth2 (25% / w=1)'}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STATIC ROUTES */}
      {activeTab === 'static' && (
        <div role="tabpanel" id="routing-panel-static" aria-labelledby="routing-tab-static" tabIndex={0} className="space-y-6">
          <form onSubmit={handleAddRoute} className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
            <input
              type="text"
              required
              placeholder="Destination CIDR (e.g. 10.40.0.0/16)"
              aria-label="Destination CIDR"
              value={newNet}
              onChange={(e) => setNewNet(e.target.value)}
              className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 font-mono text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
            />
            <input
              type="text"
              required
              placeholder="Next-Hop Gateway (e.g. 192.168.100.254)"
              aria-label="Next-hop gateway"
              value={newGw}
              onChange={(e) => setNewGw(e.target.value)}
              className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 font-mono text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
            />
            <select
              value={newIface}
              aria-label="Interface for static route"
              onChange={(e) => setNewIface(e.target.value)}
              className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 font-mono text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
            >
              <option value="LAN (eth1)">LAN (eth1)</option>
              <option value="WAN (eth0)">WAN (eth0)</option>
              <option value="OPT1 (eth2)">OPT1 (eth2)</option>
              <option value="WG0 (wg0)">WG0 (wg0)</option>
            </select>
            <input
              type="text"
              placeholder="Description"
              aria-label="Route description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
            >
              <Plus className="w-4 h-4" />
              <span>Add Static Route</span>
            </button>
          </form>

          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden overflow-x-auto" tabIndex={0} role="region" aria-label="Static routes table">
            <table className="w-full text-left text-xs">
              <caption className="sr-only">Static routes</caption>
              <thead className="bg-[color-mix(in_srgb,var(--theme-bg)_70%,transparent)] border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th scope="col" className="p-3 pl-4">State</th>
                  <th scope="col" className="p-3">Destination Prefix</th>
                  <th scope="col" className="p-3">Next-Hop Gateway</th>
                  <th scope="col" className="p-3">Interface</th>
                  <th scope="col" className="p-3">Metric</th>
                  <th scope="col" className="p-3 pr-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)] font-mono text-[var(--theme-text)]">
                {staticRoutes.map((r) => (
                  <tr key={r.id} className={`hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)] ${!r.enabled ? 'opacity-50' : ''}`}>
                    <td className="p-3 pl-4">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={r.enabled}
                        aria-label={`${r.enabled ? 'Disable' : 'Enable'} static route ${r.network} via ${r.gateway}`}
                        onClick={() => toggleRoute(r.id)}
                        className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 shrink-0 ${
                          r.enabled ? 'bg-[var(--theme-accent)]' : 'bg-[var(--theme-border)]'
                        } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white transition-transform ${
                            r.enabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </td>
                    <td className="p-3 font-bold text-[var(--theme-accent)]">{r.network}</td>
                    <td className="p-3 text-[var(--theme-text)]">{r.gateway}</td>
                    <td className="p-3 text-cyan-400 font-sans font-semibold">{r.iface}</td>
                    <td className="p-3 text-[var(--theme-text-muted)]">{r.metric}</td>
                    <td className="p-3 pr-4 font-sans text-[var(--theme-text)]">{r.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: FRROUTING DYNAMIC PROTOCOLS */}
      {activeTab === 'frr' && (
        <div role="tabpanel" id="routing-panel-frr" aria-labelledby="routing-tab-frr" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">FRRouting Control Plane</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-accent)] mt-1">FRR 10.2 Active</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">bgpd • ospfd • bfdd • zebra</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Local Autonomous System</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-text)] mt-1">AS 65010</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">Router ID: 192.168.100.1</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">RPKI Origin Validation</span>
              <div className="text-xl font-bold font-mono text-cyan-400 mt-1">ENFORCED</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">Routinator RTR :3323 Validated</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">BFD Liveness Timer</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-accent)] mt-1">300ms &times; 3</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">&lt;900ms sub-second convergence</span>
            </div>
          </div>

          {/* BGP Neighbors Table */}
          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <div className="p-4 border-b border-[var(--theme-border)] flex items-center justify-between">
              <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[var(--theme-accent)]" />
                <span>BGP4 / MP-BGP &amp; OSPFv2 Adjacencies</span>
              </h3>
              <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
                3 / 3 Sessions Established
              </span>
            </div>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="BGP and OSPF adjacencies table">
              <table className="w-full text-left text-xs">
                <caption className="sr-only">BGP4, MP-BGP and OSPFv2 adjacencies</caption>
                <thead className="bg-[color-mix(in_srgb,var(--theme-bg)_70%,transparent)] border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th scope="col" className="p-3 pl-4">Protocol</th>
                    <th scope="col" className="p-3">Neighbor / Peer</th>
                    <th scope="col" className="p-3">Remote ASN / Area</th>
                    <th scope="col" className="p-3">BFD Status</th>
                    <th scope="col" className="p-3">Prefixes Rx / Tx</th>
                    <th scope="col" className="p-3">Uptime</th>
                    <th scope="col" className="p-3 pr-4">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)] font-mono text-[var(--theme-text)]">
                  {[
                    {
                      proto: 'eBGP',
                      peer: '198.51.100.1 (ISP-A Transit)',
                      asn: 'AS 64512',
                      bfd: 'Up (300ms)',
                      prefixes: '948,210 / 2',
                      uptime: '14d 06h 31m',
                      state: 'Established',
                    },
                    {
                      proto: 'iBGP',
                      peer: '10.10.0.2 (Edge-Frankfurt-DC)',
                      asn: 'AS 65010',
                      bfd: 'Up (300ms)',
                      prefixes: '18 / 12',
                      uptime: '14d 06h 29m',
                      state: 'Established',
                    },
                    {
                      proto: 'OSPFv2',
                      peer: '192.168.100.254 (Core-L3-SW)',
                      asn: 'Area 0.0.0.0',
                      bfd: 'Up (300ms)',
                      prefixes: '24 LSAs',
                      uptime: '14d 06h 32m',
                      state: 'Full / DR',
                    },
                  ].map((adj) => (
                    <tr key={adj.peer} className="hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)]">
                      <td className="p-3 pl-4 font-bold text-cyan-400">{adj.proto}</td>
                      <td className="p-3 text-[var(--theme-text)]">{adj.peer}</td>
                      <td className="p-3 text-[var(--theme-text)]">{adj.asn}</td>
                      <td className="p-3 text-[var(--theme-accent)]">{adj.bfd}</td>
                      <td className="p-3 text-[var(--theme-text)]">{adj.prefixes}</td>
                      <td className="p-3 text-[var(--theme-text-muted)]">{adj.uptime}</td>
                      <td className="p-3 pr-4">
                        <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[10px] font-sans font-bold uppercase">
                          {adj.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
