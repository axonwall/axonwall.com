'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Activity,
  Zap,
  Terminal,
  Radio,
  CheckCircle2,
  Lock,
  RefreshCw,
  Cpu,
  Layers,
  ArrowUpRight,
  Sparkles,
  Pause,
  Play,
} from 'lucide-react';
import { RELEASE_TAG } from '@/lib/release';

// Static 50-bar packet waveform, memoized so the 2 s telemetry tick does not
// re-render it (it never changes).
const PACKET_WAVEFORM_BARS = [
  38, 45, 60, 52, 78, 65, 85, 92, 70, 62, 80, 95, 88, 76, 84, 98, 90, 72, 85, 91, 68, 74, 82, 89, 95,
  78, 86, 92, 84, 75, 88, 96, 91, 83, 79, 87, 94, 89, 77, 85, 92, 99, 88, 73, 81, 90, 96, 82, 88, 94,
];

const PacketWaveform = React.memo(function PacketWaveform() {
  return (
    <div className="h-16 w-full flex items-end gap-1 px-1 py-1 bg-[var(--theme-card)]/60 rounded-lg border border-[var(--theme-border)]/60 relative overflow-hidden">
      <div className="absolute top-2 left-3 text-[10px] text-[var(--theme-text-muted)] font-mono flex items-center gap-2">
        <span>INTERFACE eth0 (WAN 2.5GbE)</span>
        <span className="text-[var(--theme-accent-hover)]">● TX: 1.18 Gbps</span>
        <span className="text-sky-400">● RX: 2.39 Gbps</span>
      </div>
      {PACKET_WAVEFORM_BARS.map((h, i) => (
        <div
          key={i}
          className="flex-1 bg-gradient-to-t from-[var(--theme-accent)]/40 via-[var(--theme-accent-hover)]/80 to-[var(--theme-ring)] rounded-t-sm motion-safe:transition-all duration-500"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
});

export const HeroSecurityHUD: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stream' | 'nftables' | 'threats'>('stream');
  const [packetCounter, setPacketCounter] = useState(2841920);
  const [threatCount, setThreatCount] = useState(14820);
  const [pingMs, setPingMs] = useState(0.24);
  const [liveUpdates, setLiveUpdates] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const HUD_TABS = [
    { id: 'stream', label: 'Real-time Packet Flow' },
    { id: 'nftables', label: 'Atomic nftables Engine' },
    { id: 'threats', label: 'Threat Defense Map' },
  ] as const;

  // WAI-ARIA tabs keyboard support: arrows move between tabs, Home/End jump.
  const handleTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % HUD_TABS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + HUD_TABS.length) % HUD_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = HUD_TABS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveTab(HUD_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  // Honor the reduced-motion preference and tab visibility for the simulated feed.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const onMotionChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onMotionChange);
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      mediaQuery.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Simulated telemetry oscillation — paused when the user pauses it, when
  // reduced motion is preferred, or when the tab is hidden.
  const updatesRunning = liveUpdates && !prefersReducedMotion && tabVisible;
  useEffect(() => {
    if (!updatesRunning) return;
    const timer = setInterval(() => {
      setPacketCounter((prev) => prev + Math.floor(Math.random() * 450) + 120);
      if (Math.random() > 0.6) {
        setThreatCount((prev) => prev + 1);
      }
      setPingMs(Number((0.2 + Math.random() * 0.08).toFixed(2)));
    }, 2000);
    return () => clearInterval(timer);
  }, [updatesRunning]);

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-10 rounded-2xl bg-[var(--theme-card)]/90 border border-[var(--theme-border)] shadow-2xl p-4 sm:p-6 text-left overflow-hidden backdrop-blur-xl">
      {/* Background cyber grid & glow */}
      <div className="absolute inset-0 cyber-grid-dense opacity-40 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--theme-accent)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top HUD Header Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--theme-border)]/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[var(--theme-accent)]/80 inline-block" />
          </div>
          <div className="h-4 w-px bg-[var(--theme-border)] mx-1 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[var(--theme-accent)]/10 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)] motion-safe:animate-ping" />
              SIMULATED TELEMETRY
            </span>
            <span className="text-xs font-mono text-[var(--theme-text-muted)] hidden sm:inline">
              Axonwall {RELEASE_TAG} • Lean Core (47 Plugins) • Linux 6.12 LTS • Dual-Stack XDP + 5-Hook BPF-LSM + BPF_TOKEN
            </span>
          </div>
        </div>

        {/* Commit-Confirm Safeguard Badge */}
        <div className="flex items-center gap-2 bg-[var(--theme-card)]/80 border border-amber-500/30 px-3 py-1 rounded-lg text-xs font-mono text-amber-300">
          <RefreshCw className="w-3 h-3 text-amber-400 motion-safe:animate-spin" style={{ animationDuration: '6s' }} />
          <span>Commit-Confirm Watchdog:</span>
          <span className="font-bold text-[var(--theme-text)] bg-amber-950/80 px-1.5 py-0.5 rounded border border-amber-500/40">
            ARMED (60s)
          </span>
          <span className="hidden md:inline text-[10px] text-[var(--theme-text-muted)] ml-1">Zero Lockout Risk</span>
        </div>

        {/* Pause / resume simulated telemetry */}
        <button
          type="button"
          onClick={() => setLiveUpdates((prev) => !prev)}
          aria-pressed={liveUpdates}
          aria-label={liveUpdates ? 'Pause simulated telemetry updates' : 'Resume simulated telemetry updates'}
          className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[44px] rounded-lg text-xs font-mono bg-[var(--theme-border)] text-[var(--theme-text)] border border-[var(--theme-border)] hover:text-[var(--theme-text)] transition"
        >
          {liveUpdates ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{liveUpdates ? 'Pause' : 'Resume'}</span>
        </button>
      </div>

      {/* Simulated-data disclosure: this panel is a demo, not a live appliance */}
      <p className="relative z-10 mt-4 text-[11px] text-[var(--theme-text-muted)]">
        Simulated demo telemetry — all values on this panel are illustrative and generated locally in your
        browser, not measured from a live appliance.
      </p>

      {/* Key Metric Tiles */}
      <div aria-live="off" className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 my-5">
        {/* Metric 1: nftables Line-Rate */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/80 hover:border-[var(--theme-accent)]/30 transition">
          <div className="flex items-center justify-between text-[var(--theme-text-muted)] text-[11px] font-mono uppercase">
            <span>nftables Forward</span>
            <Zap className="w-3.5 h-3.5 text-[var(--theme-accent-hover)]" />
          </div>
          <div className="text-lg sm:text-xl font-bold font-mono text-[var(--theme-text)] mt-1">
            {packetCounter.toLocaleString()} <span className="text-xs font-normal text-[var(--theme-text-muted)]">pps</span>
          </div>
          <div className="text-[11px] text-[var(--theme-accent-hover)] mt-1 flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3 h-3 shrink-0" /> Multi-core lockless RSS
          </div>
        </div>

        {/* Metric 2: CAKE Bufferbloat Latency */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/80 hover:border-sky-500/30 transition">
          <div className="flex items-center justify-between text-[var(--theme-text-muted)] text-[11px] font-mono uppercase">
            <span>Bufferbloat (CAKE)</span>
            <Activity className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <div className="text-lg sm:text-xl font-bold font-mono text-sky-400 mt-1">
            {pingMs} <span className="text-xs font-normal text-[var(--theme-text-muted)]">ms ping</span>
          </div>
          <div className="text-[11px] text-sky-300 mt-1 flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3 h-3 shrink-0 text-sky-400" /> DiffServ DSCP voice prio
          </div>
        </div>

        {/* Metric 3: CrowdSec CTI Blocks */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/80 hover:border-purple-500/30 transition">
          <div className="flex items-center justify-between text-[var(--theme-text-muted)] text-[11px] font-mono uppercase">
            <span>CrowdSec LAPI Bouncer</span>
            <Radio className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-lg sm:text-xl font-bold font-mono text-purple-300 mt-1">
            {threatCount.toLocaleString()} <span className="text-xs font-normal text-[var(--theme-text-muted)]">threat IPs</span>
          </div>
          <div className="text-[11px] text-purple-400 mt-1 flex items-center gap-1 font-medium">
            <Lock className="w-3 h-3 shrink-0" /> Zero reload RAM sets
          </div>
        </div>

        {/* Metric 4: Suricata IPS */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/80 hover:border-[var(--theme-accent)]/30 transition">
          <div className="flex items-center justify-between text-[var(--theme-text-muted)] text-[11px] font-mono uppercase">
            <span>Suricata 7 Layer-7</span>
            <Shield className="w-3.5 h-3.5 text-[var(--theme-accent-hover)]" />
          </div>
          <div className="text-lg sm:text-xl font-bold font-mono text-[var(--theme-accent-hover)] mt-1">
            100% Fail-Open
          </div>
          <div className="text-[11px] text-[var(--theme-accent-hover)] mt-1 flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3 h-3 shrink-0" /> NFQUEUE bypass safe
          </div>
        </div>
      </div>

      {/* Interactive View Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Security HUD views"
        className="relative z-10 flex items-center gap-2 border-b border-[var(--theme-border)]/80 pb-2 mb-3"
      >
        <button
          id="hud-tab-stream"
          role="tab"
          aria-selected={activeTab === 'stream'}
          aria-controls="hud-panel-stream"
          tabIndex={activeTab === 'stream' ? 0 : -1}
          ref={(el) => {
            tabRefs.current[0] = el;
          }}
          onClick={() => setActiveTab('stream')}
          onKeyDown={(event) => handleTabKeyDown(event, 0)}
          className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-mono font-medium transition flex items-center gap-1.5 ${
            activeTab === 'stream'
              ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30'
              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/50'
          }`}
        >
          <Activity className="w-3.5 h-3.5" /> Real-time Packet Flow
        </button>
        <button
          id="hud-tab-nftables"
          role="tab"
          aria-selected={activeTab === 'nftables'}
          aria-controls="hud-panel-nftables"
          tabIndex={activeTab === 'nftables' ? 0 : -1}
          ref={(el) => {
            tabRefs.current[1] = el;
          }}
          onClick={() => setActiveTab('nftables')}
          onKeyDown={(event) => handleTabKeyDown(event, 1)}
          className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-mono font-medium transition flex items-center gap-1.5 ${
            activeTab === 'nftables'
              ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30'
              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/50'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" /> Atomic nftables Engine
        </button>
        <button
          id="hud-tab-threats"
          role="tab"
          aria-selected={activeTab === 'threats'}
          aria-controls="hud-panel-threats"
          tabIndex={activeTab === 'threats' ? 0 : -1}
          ref={(el) => {
            tabRefs.current[2] = el;
          }}
          onClick={() => setActiveTab('threats')}
          onKeyDown={(event) => handleTabKeyDown(event, 2)}
          className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-mono font-medium transition flex items-center gap-1.5 ${
            activeTab === 'threats'
              ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30'
              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/50'
          }`}
        >
          <Radio className="w-3.5 h-3.5" /> Threat Defense Map
        </button>
      </div>

      {/* Tab Panels */}
      <div className="relative z-10 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] p-4 font-mono text-xs overflow-hidden">
        {activeTab === 'stream' && (
          <div role="tabpanel" id="hud-panel-stream" aria-labelledby="hud-tab-stream" tabIndex={0} className="space-y-3">
            {/* Visual SVG Packet Waveform */}
            <PacketWaveform />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-[var(--theme-text-muted)] pt-1">
              <div className="flex items-center justify-between p-2 rounded bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/60">
                <span>Kernel BPF Bypass:</span>
                <span className="text-[var(--theme-accent-hover)] font-bold">Dual-Stack VLAN XDP + LRU</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/60">
                <span>WireGuard Peers:</span>
                <span className="text-sky-400 font-bold">14 Connected (Kernel DCO)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[var(--theme-card)]/80 border border-[var(--theme-border)]/60">
                <span>DNS Query Latency:</span>
                <span className="text-purple-400 font-bold">0.8 ms (Local Kea + Unbound)</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'nftables' && (
          <div role="tabpanel" id="hud-panel-nftables" aria-labelledby="hud-tab-nftables" tabIndex={0} className="space-y-1 text-[var(--theme-text)] leading-relaxed overflow-x-auto">
            <div className="text-[var(--theme-text-muted)]"># Atomic transaction: commit-confirm staged in kernel memory</div>
            <div>
              <span className="text-purple-400">table</span> <span className="text-sky-400">inet</span> axonwall &#123;
            </div>
            <div className="pl-4">
              <span className="text-[var(--theme-text-muted)]"># Hardware offloaded fastpath for established flows</span>
            </div>
            <div className="pl-4">
              <span className="text-[var(--theme-accent-hover)]">flowtable</span> ft &#123; <span className="text-amber-400">hook</span> ingress <span className="text-amber-400">priority</span> filter; <span className="text-amber-400">devices</span> = &#123; eth0, eth1 &#125;; &#125;
            </div>
            <div className="pl-4">
              <span className="text-[var(--theme-accent-hover)]">chain</span> forward &#123; <span className="text-amber-400">type</span> filter <span className="text-amber-400">hook</span> forward <span className="text-amber-400">priority</span> 0; <span className="text-rose-400">policy drop;</span>
            </div>
            <div className="pl-8">
              ip protocol &#123; tcp, udp &#125; flow add @ft
            </div>
            <div className="pl-8">
              ct state established,related <span className="text-[var(--theme-accent-hover)]">accept</span>
            </div>
            <div className="pl-8">
              ip saddr @crowdsec_blackhole <span className="text-rose-400">drop</span>
            </div>
            <div className="pl-4">&#125;</div>
            <div>&#125;</div>
            <div className="text-sky-400 pt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-accent-hover)]" />
              <span>Ruleset verified safe. Atomic activation in 1.2ms without dropping state table.</span>
            </div>
          </div>
        )}

        {activeTab === 'threats' && (
          <div role="tabpanel" id="hud-panel-threats" aria-labelledby="hud-tab-threats" tabIndex={0} className="space-y-2">
            <div className="flex items-center justify-between text-[var(--theme-text-muted)] text-[11px] pb-1 border-b border-[var(--theme-border)]">
              <span>ACTIVE DEFENSE FEED</span>
              <span>KERNEL REACTION</span>
              <span>STATUS</span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between p-1.5 rounded bg-[var(--theme-card)]/60">
                <span className="text-[var(--theme-text)]">CrowdSec Community Consensus (LAPI)</span>
                <span className="text-rose-400 font-mono">18,432 CIDRs dropped</span>
                <span className="text-[var(--theme-accent-hover)] font-bold">Synchronized</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-[var(--theme-card)]/60">
                <span className="text-[var(--theme-text)]">Suricata Layer-7 Emerging Threats</span>
                <span className="text-amber-400 font-mono">NFQUEUE Fail-Open</span>
                <span className="text-[var(--theme-accent-hover)] font-bold">Inspecting</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-[var(--theme-card)]/60">
                <span className="text-[var(--theme-text)]">DNS Blocklist (Ad/Telemetry/Malware)</span>
                <span className="text-sky-400 font-mono">412,890 hostnames sinkholed</span>
                <span className="text-[var(--theme-accent-hover)] font-bold">0.0ms nxdomain</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-[var(--theme-card)]/60">
                <span className="text-[var(--theme-text)]">5-Hook CO-RE BPF-LSM + BPF_TOKEN (6.9+)</span>
                <span className="text-purple-400 font-mono">AF_ALG / SQPOLL / UserNS gated</span>
                <span className="text-[var(--theme-accent-hover)] font-bold">Ring-0 Enforced</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status Callout */}
      <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--theme-text-muted)] pt-2 border-t border-[var(--theme-border)]/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--theme-accent-hover)]" />
          <span>Zero cloud dependency. All packets analyzed locally on your own hardware.</span>
        </div>
        <div className="font-mono text-[11px] text-[var(--theme-text-muted)]">
          commit-hash: <span className="text-[var(--theme-text)]">db34993</span> • 0 dropped frames
        </div>
      </div>
    </div>
  );
};
