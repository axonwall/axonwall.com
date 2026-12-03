'use client';

import React, { useState } from 'react';
import { Wifi, Copy, Check, Server, Shield, RefreshCw, Zap } from 'lucide-react';
import { DemoSatelliteNode, INITIAL_SATELLITES } from '../demoState';

export function FleetView() {
  const [nodes] = useState<DemoSatelliteNode[]>(INITIAL_SATELLITES);
  const [ztpToken] = useState('ztp_demo_TOKEN');
  const [copiedZtp, setCopiedZtp] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const ztpCommand = `./axonwall-satellite \\
  -core wss://hub.axonwall.corp:2966/ws/satellite \\
  -id sat-node-$(cat /sys/class/net/eth0/address | tr -d ':') \\
  -token ${ztpToken}`;

  // Clipboard write is async: only report "Copied" once it resolves.
  const handleCopyZtp = async () => {
    try {
      await navigator.clipboard.writeText(ztpCommand);
      setCopiedZtp(true);
      setCopyFailed(false);
      setTimeout(() => setCopiedZtp(false), 2000);
    } catch {
      setCopiedZtp(false);
      setCopyFailed(true);
      setTimeout(() => setCopyFailed(false), 3000);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
            <Wifi className="w-6 h-6 text-[var(--theme-accent)]" />
            <span>Satellite Fleet Manager</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
            Centralized orchestration of remote edge micro-firewalls running on OpenWrt, Debian, or Raspberry Pi.
          </p>
        </div>

        <button
          onClick={handleCopyZtp}
          className="px-3.5 py-1.5 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
        >
          {copiedZtp ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span aria-live="polite">
            {copiedZtp ? 'Copied ZTP Command' : copyFailed ? 'Copy failed — try again' : 'Copy Edge ZTP Bootstrap'}
          </span>
        </button>
      </div>

      {/* Edge Satellites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3 hover:border-[var(--theme-border)] transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--theme-accent)] motion-safe:animate-pulse" />
                <h3 className="font-bold text-sm text-[var(--theme-text)]">{node.name}</h3>
              </div>
              <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2 py-0.5 rounded border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
                {node.latencyMs} ms RTT
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[var(--theme-text)]">
              <div>
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Public IPv4:</span>
                <span>{node.ip}</span>
              </div>
              <div>
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Region:</span>
                <span className="font-sans text-[var(--theme-text)]">{node.region}</span>
              </div>
              <div>
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Policy Version:</span>
                <span className="text-[var(--theme-accent)]">v{node.policyVersion} (Synchronized)</span>
              </div>
              <div>
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Last Heartbeat:</span>
                <span>{node.lastHeartbeatSec}s ago</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--theme-border)] flex items-center justify-between text-xs text-[var(--theme-text-muted)]">
              <div className="flex items-center gap-3">
                <span>CPU: <strong className="text-[var(--theme-text)]">{node.cpuPercent}%</strong></span>
                <span>RAM: <strong className="text-[var(--theme-text)]">{node.memoryPercent}%</strong></span>
              </div>
              <span className="text-[var(--theme-accent)] font-mono">{node.activeTunnels} Mesh Tunnels</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bootstrapping Command Card */}
      <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
        <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
          <Zap className="w-4 h-4 text-[var(--theme-accent)]" />
          <span>Zero-Touch Provisioning (ZTP) Command via Port 2966</span>
        </h3>
        <p className="text-xs text-[var(--theme-text-muted)]">
          Execute this single command on any remote Linux or OpenWrt edge device to automatically join the fleet and download its declarative nftables policy:
        </p>

        <pre className="p-3 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg text-xs font-mono text-[var(--theme-accent)] overflow-x-auto">
          {ztpCommand}
        </pre>
      </div>
    </div>
  );
}
