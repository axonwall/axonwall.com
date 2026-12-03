'use client';

import React, { useState, useRef } from 'react';
import {
  ShieldAlert,
  Ban,
  Globe,
  Radio,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Play,
  Lock,
  Binary,
  Database,
  ShieldCheck,
} from 'lucide-react';
import { DemoCrowdSecAlert, INITIAL_CROWDSEC_ALERTS } from '../demoState';

export function ThreatDefenseView() {
  const [activeTab, setActiveTab] = useState<'sinkhole' | 'geoip' | 'crowdsec' | 'rootkit' | 'harvester'>('sinkhole');
  const [harvesterEnabled, setHarvesterEnabled] = useState(true);
  const [simulatedBlackboxCount, setSimulatedBlackboxCount] = useState(142);

  // DNS Sinkhole Test State
  const [testDomain, setTestDomain] = useState('');
  const [testResult, setTestResult] = useState<{ domain: string; blocked: boolean; category?: string } | null>(null);

  // GeoIP Country Block Toggles
  const [blockedCountries, setBlockedCountries] = useState<Record<string, boolean>>({
    RU: true,
    CN: true,
    KP: true,
    IR: true,
    BY: false,
    BR: false,
    VN: false,
  });

  // CrowdSec decisions state
  const [alerts, setAlerts] = useState<DemoCrowdSecAlert[]>(INITIAL_CROWDSEC_ALERTS);
  const [banIp, setBanIp] = useState('');
  const [banReason, setBanReason] = useState('');

  const THREAT_TABS = ['sinkhole', 'geoip', 'crowdsec', 'rootkit', 'harvester'] as const;
  const threatTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleThreatTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % THREAT_TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + THREAT_TABS.length) % THREAT_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = THREAT_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActiveTab(THREAT_TABS[next]);
    threatTabRefs.current[next]?.focus();
  };

  const handleTestDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testDomain.trim()) return;
    const domain = testDomain.toLowerCase().trim();
    const isBad =
      domain.includes('malware') ||
      domain.includes('telemetry') ||
      domain.includes('ad') ||
      domain.includes('c2') ||
      domain.endsWith('.ru') ||
      domain.endsWith('.top') ||
      domain.includes('track');

    setTestResult({
      domain,
      blocked: isBad,
      category: isBad ? 'High-Risk Malicious / Telemetry Feed (OISD)' : 'Legitimate Domain (Pass)',
    });
  };

  const handleAddBan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!banIp.trim()) return;
    const newAlert: DemoCrowdSecAlert = {
      id: `cs-${Date.now()}`,
      ip: banIp.trim(),
      country: 'MANUAL',
      reason: banReason.trim() || 'Manual admin block decision',
      action: 'ban',
      duration: '24h remaining',
      timestamp: 'Just now',
    };
    setAlerts([newAlert, ...alerts]);
    setBanIp('');
    setBanReason('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-[var(--theme-accent)]" />
          <span>Threat Defense & Security Intelligence</span>
        </h1>
        <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
          Automated line-rate packet drops, multi-feed DNS sinkholes, GeoIP filtering, and CrowdSec bouncer.
        </p>
      </div>

      {/* Sub Tabs */}
      <div
        role="tablist"
        aria-label="Threat defense sections"
        className="flex border-b border-[var(--theme-border)] space-x-6 text-xs font-semibold"
      >
        {(
          [
            { key: 'sinkhole', label: 'DNS Sinkhole (RPZ)', Icon: Ban },
            { key: 'geoip', label: 'GeoIP Location Filter', Icon: Globe },
            { key: 'crowdsec', label: 'CrowdSec Bouncer', Icon: Radio },
            { key: 'rootkit', label: 'Ghost-in-the-Ring & Rootkit Hunter', Icon: Lock },
            { key: 'harvester', label: 'Blackbox Threat Harvester', Icon: Binary },
          ] as const
        ).map(({ key, label, Icon }, i) => (
          <button
            key={key}
            ref={(el) => {
              threatTabRefs.current[i] = el;
            }}
            role="tab"
            id={`threat-tab-${key}`}
            aria-selected={activeTab === key}
            aria-controls={`threat-panel-${key}`}
            tabIndex={activeTab === key ? 0 : -1}
            onClick={() => setActiveTab(key)}
            onKeyDown={(e) => handleThreatTabKeyDown(e, i)}
            className={`pb-3 flex items-center gap-2 transition-colors border-b-2 ${
              activeTab === key
                ? key === 'harvester'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-[var(--theme-accent)] text-[var(--theme-accent)]'
                : 'border-transparent text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
            } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: DNS SINKHOLE */}
      {activeTab === 'sinkhole' && (
        <div role="tabpanel" id="threat-panel-sinkhole" aria-labelledby="threat-tab-sinkhole" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Sinkholed Queries Today</span>
              <div className="text-2xl font-bold font-mono text-[var(--theme-accent)] mt-1">3,912</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">2.7% of total DNS requests</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Active Threat Feeds</span>
              <div className="text-2xl font-bold font-mono text-[var(--theme-text)] mt-1">4 Lists</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">2,481,200 malicious domains</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Response Policy Zone</span>
              <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">0.0.0.0</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">Zero-latency NXDOMAIN return</span>
            </div>
          </div>

          {/* Live Sinkhole Query Tester */}
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
            <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
              <Search className="w-4 h-4 text-[var(--theme-accent)]" />
              <span>Simulate DNS Domain Sinkhole Evaluation</span>
            </h3>
            <p className="text-xs text-[var(--theme-text-muted)]">
              Test whether a domain or C2 endpoint is recognized and quarantined by the Unbound DNS RPZ engine:
            </p>

            <form onSubmit={handleTestDomain} className="flex gap-2">
              <input
                type="text"
                value={testDomain}
                onChange={(e) => setTestDomain(e.target.value)}
                placeholder="Try: cobaltstrike-c2.ru, tracking.telemetry.microsoft.com, github.com"
                aria-label="Domain to test against the DNS sinkhole"
                className="flex-1 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 text-xs font-mono text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold text-xs flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Evaluate</span>
              </button>
            </form>

            {testResult && (
              <>
              <div
                className={`p-3.5 rounded-lg border text-xs flex items-center justify-between ${
                  testResult.blocked
                    ? 'bg-red-500/10 border-red-500/30 text-red-300'
                    : 'bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)]'
                }`}
              >
                <div className="flex items-center gap-2 font-mono">
                  {testResult.blocked ? <XCircle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-[var(--theme-accent)]" />}
                  <span>{testResult.domain}</span>
                  <span className="text-[var(--theme-text-muted)] font-sans">&rarr;</span>
                  <span className="font-bold">{testResult.blocked ? 'SINKHOLED (0.0.0.0)' : 'ALLOWED (Resolved)'}</span>
                </div>
                <span className="text-[11px] font-sans text-[var(--theme-text-muted)]">{testResult.category}</span>
              </div>
              <p className="text-[11px] text-[var(--theme-text-muted)]">
                Demo heuristic only — keyword matching, not a real threat-feed lookup.
              </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: GEOIP FILTER */}
      {activeTab === 'geoip' && (
        <div role="tabpanel" id="threat-panel-geoip" aria-labelledby="threat-tab-geoip" tabIndex={0} className="space-y-6">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
            <h3 className="font-semibold text-sm text-[var(--theme-text)]">nftables Country Filter Sets</h3>
            <p className="text-xs text-[var(--theme-text-muted)] mt-1">
              Axonwall uses in-kernel nftables sets populated from MaxMind GeoLite2 databases. Packets from blocked nations are dropped in the prerouting raw table before conntrack allocation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { code: 'RU', name: 'Russian Federation', drops: '84,192' },
              { code: 'CN', name: "People's Republic of China", drops: '124,510' },
              { code: 'KP', name: 'North Korea', drops: '1,280' },
              { code: 'IR', name: 'Islamic Republic of Iran', drops: '24,190' },
              { code: 'BY', name: 'Belarus', drops: '4,102' },
              { code: 'BR', name: 'Brazil', drops: '12,410' },
            ].map((c) => {
              const isBlocked = !!blockedCountries[c.code];
              return (
                <div
                  key={c.code}
                  className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
                    isBlocked
                      ? 'bg-red-500/10 border-red-500/30'
                      : 'bg-[var(--theme-card)] border-[var(--theme-border)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-[var(--theme-text)]">{c.code}</span>
                      <span className="text-xs text-[var(--theme-text)] font-sans">{c.name}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[var(--theme-text-muted)] mt-1 block">
                      {isBlocked ? `${c.drops} pkts dropped` : 'Pass-through'}
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      setBlockedCountries((prev) => ({
                        ...prev,
                        [c.code]: !prev[c.code],
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isBlocked
                        ? 'bg-red-600 hover:bg-red-500 text-[var(--theme-text)]'
                        : 'bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-text)]'
                    } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                  >
                    {isBlocked ? 'Blocked' : 'Allow'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CROWDSEC BOUNCER */}
      {activeTab === 'crowdsec' && (
        <div role="tabpanel" id="threat-panel-crowdsec" aria-labelledby="threat-tab-crowdsec" tabIndex={0} className="space-y-6">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-sm text-[var(--theme-text)]">Active CrowdSec Decisions</h3>
              <p className="text-xs text-[var(--theme-text-muted)] mt-0.5">
                Collaborative threat intelligence bouncer blocking brute-force attacks and port scans.
              </p>
            </div>
            <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
              Bouncer Active
            </span>
          </div>

          {/* Manual Ban Trigger */}
          <form onSubmit={handleAddBan} className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              placeholder="IP Address (e.g. 198.51.100.99)"
              aria-label="IP address to ban"
              value={banIp}
              onChange={(e) => setBanIp(e.target.value)}
              className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 text-xs font-mono text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
            />
            <input
              type="text"
              placeholder="Reason (e.g. Unauthorized credential stuffing)"
              aria-label="Reason for banning this IP"
              value={banReason}
              onChange={(e) => setBanReason(e.target.value)}
              className="flex-1 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg px-3 py-2 text-xs text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-[var(--theme-text)] text-xs font-semibold flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
            >
              <Ban className="w-3.5 h-3.5" />
              <span>Insta-Ban IP</span>
            </button>
          </form>

          {/* Alerts Table */}
          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden overflow-x-auto" tabIndex={0} role="region" aria-label="CrowdSec decisions table">
            <table className="w-full text-left text-xs">
              <caption className="sr-only">Active CrowdSec decisions</caption>
              <thead className="bg-[color-mix(in_srgb,var(--theme-bg)_70%,transparent)] border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th scope="col" className="p-3 pl-4">Target IP</th>
                  <th scope="col" className="p-3">Country / Origin</th>
                  <th scope="col" className="p-3">Detection Scenario</th>
                  <th scope="col" className="p-3">Duration</th>
                  <th scope="col" className="p-3">When</th>
                  <th scope="col" className="p-3 pr-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)] font-mono text-[var(--theme-text)]">
                {alerts.map((a) => (
                  <tr key={a.id} className="hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)]">
                    <td className="p-3 pl-4 font-bold text-[var(--theme-text)]">{a.ip}</td>
                    <td className="p-3 font-sans text-[var(--theme-text-muted)]">{a.country}</td>
                    <td className="p-3 font-sans text-red-300">{a.reason}</td>
                    <td className="p-3 text-[var(--theme-text-muted)]">{a.duration}</td>
                    <td className="p-3 font-sans text-[var(--theme-text-muted)]">{a.timestamp}</td>
                    <td className="p-3 pr-4">
                      <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-bold uppercase">
                        {a.action}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: GHOST-IN-THE-RING & 8-ENGINE ROOTKIT HUNTER */}
      {activeTab === 'rootkit' && (
        <div role="tabpanel" id="threat-panel-rootkit" aria-labelledby="threat-tab-rootkit" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">5-Hook BPF-LSM + BPF_TOKEN</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-accent)] mt-1">ENFORCED</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">CVE-2026-31431 + UserNS 6.9+</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">/proc/kcore XArray Walk</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-accent)] mt-1">0 Hidden BPF</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">prog_idr matches bpftool (16/16)</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Silicon PMU LBR Telemetry</span>
              <div className="text-xl font-bold font-mono text-cyan-400 mt-1">CLEAN</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">0 NOP-sled / kretprobe trampolines</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">8-Engine Malware Suite</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-accent)] mt-1">8 / 8 PASS</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">Lynis Hardening Index: 94/100</span>
            </div>
          </div>

          <div className="bg-[var(--theme-card)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="font-semibold text-[var(--theme-accent)] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[var(--theme-accent)]" />
                <span>5-Hook CO-RE BPF-LSM &amp; Linux 6.9+ `BPF_TOKEN_CREATE` Mediator Active</span>
              </div>
              <p className="text-[var(--theme-text-muted)]">
                CO-RE BPF-LSM program pinned at <code className="font-mono text-[var(--theme-text)]">/sys/fs/bpf/axonwall_lsm</code> denies Copy Fail (<code className="font-mono text-[var(--theme-text)]">CVE-2026-31431</code>) <code className="font-mono text-[var(--theme-text)]">AF_ALG</code> socket binds, gates <code className="font-mono text-[var(--theme-text)]">lsm/bpf</code> &amp; <code className="font-mono text-[var(--theme-text)]">lsm/uring_sqpoll</code> by <code className="font-mono text-[var(--theme-text)]">(s_dev, i_ino)</code>, and mediates <code className="font-mono text-[var(--theme-text)]">lsm/bpf_token_create</code> / <code className="font-mono text-[var(--theme-text)]">lsm/bpf_token_cmd</code> to block Ring-0 <code className="font-mono text-[var(--theme-text)]">bpf_probe_read_kernel()</code> tracing in UserNS containers.
              </p>
            </div>
            <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] whitespace-nowrap self-start sm:self-center">
              0 Exploits Permitted
            </span>
          </div>

          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <div className="p-4 border-b border-[var(--theme-border)] flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm text-[var(--theme-text)]">Host Malware &amp; Ring-0 Rootkit Engines</h3>
                <p className="text-xs text-[var(--theme-text-muted)]">
                  Combined userland forensic scanners and hardware-assisted kernel telemetry (`host-malware-rootkit`)
                </p>
              </div>
              <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
                All 8 Engines Clean
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 text-xs">
              {[
                {
                  name: '5-Hook CO-RE BPF-LSM & BPF_TOKEN Mediator (Ring-0)',
                  status: 'VERIFIED',
                  detail: 'Blocks CVE-2026-31431 AF_ALG (lsm/socket_bind), gates io_uring SQPOLL & SYS_BPF by (s_dev, i_ino), mediates UserNS BPF_TOKEN_CREATE against kprobe/lsm escapes, and walks /proc/kcore prog_idr.',
                },
                {
                  name: 'rkhunter + chkrootkit + unhide',
                  status: 'CLEAN',
                  detail: '248 known Linux kernel rootkit signatures, brute-forced hidden PID/TID namespace cross-checks (unhide), LKM table inspection, and promiscuous packet-sniffer hooks.',
                },
                {
                  name: 'ClamAV Real-Time Guard (clamonacc)',
                  status: 'ACTIVE',
                  detail: 'fanotify kernel mount guard scanning newly written ELF binaries on /tmp, /var/tmp, /dev/shm, and ZFS NAS share mountpoints before execution.',
                },
                {
                  name: 'AIDE + debsums + YARA + Lynis CIS Audit',
                  status: 'HARDENED',
                  detail: 'SHA-512 + xattr integrity verification and Debian package checksums across /boot and /usr/sbin, YARA live process memory sweeps, and automated Lynis sysctl scoring.',
                },
              ].map((engine) => (
                <div key={engine.name} className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--theme-text)]">{engine.name}</span>
                    <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] font-mono text-[10px]">
                      {engine.status}
                    </span>
                  </div>
                  <p className="text-[var(--theme-text-muted)] leading-relaxed">{engine.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: BLACKBOX THREAT-LLM HARVESTER (OPT-IN SANDBOX PREVIEW) */}
      {activeTab === 'harvester' && (
        <div role="tabpanel" id="threat-panel-harvester" aria-labelledby="threat-tab-harvester" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-cyan-500/30">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Plugin State (Opt-In)</span>
              <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
                {harvesterEnabled ? 'ACTIVE (ADAPTIVE)' : 'STANDBY (OFF)'}
              </div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">TCX + execve/memfd + DLP</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Oracle Gold Episodes</span>
              <div className="text-xl font-bold font-mono text-red-300 mt-1">{simulatedBlackboxCount}</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">Pinned in OpenZFS zstd spool</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Pre-Disk DLP Redactions</span>
              <div className="text-xl font-bold font-mono text-[var(--theme-accent)] mt-1">100% Masked</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">JWT / Bearer / AKIA / PEM scrubbed</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
              <span className="text-xs text-[var(--theme-text-muted)] font-medium">Dual-Track Bundle</span>
              <div className="text-xl font-bold font-mono text-purple-300 mt-1">.tar.zst Ready</div>
              <span className="text-[11px] text-[var(--theme-text-muted)] font-mono mt-1 block">ChatML JSONL + features.parquet</span>
            </div>
          </div>

          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              <div className="font-semibold text-[var(--theme-text)] flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" />
                <span>Interactive Blackbox Episode Simulator (`ebpf-threat-harvester`)</span>
              </div>
              <p className="text-[var(--theme-text-muted)]">
                Toggle the strictly opt-in Ring-0 harvester or synthesize a dark-port RCE + <code className="font-mono text-red-300">memfd_create</code> episode with Crypto-PAn IP anonymization.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setHarvesterEnabled((v) => !v)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] border border-[var(--theme-border)] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                {harvesterEnabled ? 'Disable Opt-In' : 'Enable Opt-In'}
              </button>
              <button
                type="button"
                onClick={() => setSimulatedBlackboxCount((c) => c + 1)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-[var(--theme-text)] transition flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                <Play className="w-3.5 h-3.5" />
                Simulate Honeypot RCE + memfd
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
              <div className="font-semibold text-cyan-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Causal Episode DSL (SFT Input • Crypto-PAn + DLP Scrubbed)</span>
              </div>
              <pre className="text-[11px] font-mono text-[var(--theme-text)] whitespace-pre-wrap leading-relaxed">
{`[EPISODE ep-gold-${simulatedBlackboxCount}] TIER=gold_malicious ORACLES=dark_port:4444,memfd_create
FLOW 198.51.196.42:54112 -> 192.0.140.10:4444 (TCP) ja4t=t13_1460_2_4_8_7
SKETCH pktSizes=[74, -66, 60, 412, -128] iatUs=[0, 180, 92, 1450, 310]
EXEC pid=4812 comm="curl" cgroup=9412802 -> SYSCALL memfd_create(MFD_CLOEXEC)
L7_SLICE POST /stage HTTP/1.1 | Authorization: Bearer [REDACTED_JWT]`}
              </pre>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
              <div className="font-semibold text-[var(--theme-accent)] flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>SFT Assistant Trace &amp; Control-Plane Uprobe Guardrails</span>
              </div>
              <pre className="text-[11px] font-mono text-[var(--theme-accent)] whitespace-pre-wrap leading-relaxed">
{`VERDICT: MALICIOUS (0.98) | MITRE: T1105, T1620 (Fileless memfd ELF Staging)
ACTION: mcp.xdp_block_ip(ip="198.51.196.42", ttlSeconds=3600)
EXPORT: axonwall-threat-corpus.tar.zst -> train.jsonl + val.jsonl + features.parquet
EXCLUDED UPROBES: axonwalld, sshd, eluvix, slapd, vault, minio, k3s, containerd, systemd, postgres`}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
