'use client';

import React, { useState, useRef, useEffect } from 'react';
import { KeyRound, Network, QrCode, CheckCircle2, Shield, Plus, Copy, Check } from 'lucide-react';
import { DemoWireGuardPeer, INITIAL_WIREGUARD_PEERS } from '../demoState';

export function VpnView() {
  const [peers, setPeers] = useState<DemoWireGuardPeer[]>(INITIAL_WIREGUARD_PEERS);
  const [selectedQrPeer, setSelectedQrPeer] = useState<DemoWireGuardPeer | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const qrModalRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // Move focus into the QR dialog on open, trap Tab inside it, close on
  // Escape, and return focus to the trigger on close.
  useEffect(() => {
    if (!selectedQrPeer) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const modal = qrModalRef.current;
    modal
      ?.querySelector<HTMLElement>(
        'input, select, button, [href], textarea, [tabindex]:not([tabindex="-1"])'
      )
      ?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedQrPeer(null);
        return;
      }
      if (e.key !== 'Tab' || !modal) return;
      const items = Array.from(
        modal.querySelectorAll<HTMLElement>(
          'input, select, button, [href], textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled'));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedQrPeer]);

  // Clipboard write is async: only report "Copied" once it resolves. This
  // handler is currently unwired (no copy button calls it), so a failure has
  // no visible surface yet — but it must never report success on reject.
  const handleCopy = async (key: string) => {
    try {
      await navigator.clipboard.writeText(key);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
          <KeyRound className="w-6 h-6 text-[var(--theme-accent)]" />
          <span>VPN &amp; Post-Quantum Zero-Trust Mesh (WireGuard + Rosenpass + Headscale)</span>
        </h1>
        <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
          High-performance ChaCha20-Poly1305 kernel encryption hardened with Post-Quantum Rosenpass Dual-KEM (Classic McEliece 460896 + ML-KEM-512 / Kyber-512) and Headscale mesh coordination.
        </p>
      </div>

      {/* Post-Quantum Rosenpass Dual-KEM Status Card */}
      <div className="bg-[var(--theme-card)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
              <Shield className="w-4 h-4 text-[var(--theme-accent)]" />
              <span>Post-Quantum Rosenpass Dual-KEM Sidecar (rosenpass)</span>
            </h3>
            <p className="text-xs text-[var(--theme-text-muted)]">
              Hybrid Classic McEliece 460896 + ML-KEM-512 (Kyber-512) key exchange rotating kernel WireGuard PSKs every 120 seconds on UDP :9999.
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] self-start sm:self-auto">
            PQ-KEM Epoch #1,492 • Rotation 120s
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border)]">
            <div className="text-[var(--theme-text-muted)] text-[10px] font-sans uppercase tracking-wider">Static KEM (Long-Term Identity)</div>
            <div className="text-[var(--theme-accent)] font-bold mt-1">Classic McEliece 460896</div>
            <div className="text-[11px] text-[var(--theme-text-muted)] mt-0.5">524 KB Public Key • Code-Based</div>
          </div>
          <div className="p-3 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border)]">
            <div className="text-[var(--theme-text-muted)] text-[10px] font-sans uppercase tracking-wider">Ephemeral KEM (Forward Secrecy)</div>
            <div className="text-cyan-400 font-bold mt-1">ML-KEM-512 (Kyber-512 / FIPS 203)</div>
            <div className="text-[11px] text-[var(--theme-text-muted)] mt-0.5">Module-Lattice Ephemeral Keying</div>
          </div>
          <div className="p-3 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border)]">
            <div className="text-[var(--theme-text-muted)] text-[10px] font-sans uppercase tracking-wider">Kernel Data Plane Injection</div>
            <div className="text-[var(--theme-text)] font-bold mt-1">wg set wg0 peer &lt;pub&gt; psk</div>
            <div className="text-[11px] text-[var(--theme-accent)] mt-0.5">Zero Throughput Penalty (Line-Rate)</div>
          </div>
        </div>
      </div>

      {/* WireGuard Peer Management */}
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[var(--theme-border)] flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
              <Shield className="w-4 h-4 text-[var(--theme-accent)]" />
              <span>WireGuard Peers (wg0)</span>
            </h3>
            <p className="text-xs text-[var(--theme-text-muted)]">Tunnel Subnet: 10.10.0.1/24 • Listen Port: 51820/UDP</p>
          </div>
          <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
            {peers.filter((p) => p.status === 'connected').length} / {peers.length} Active
          </span>
        </div>

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="WireGuard peers table">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">WireGuard peers on wg0</caption>
            <thead className="bg-[color-mix(in_srgb,var(--theme-bg)_70%,transparent)] border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th scope="col" className="p-3 pl-4">Peer Device</th>
                <th scope="col" className="p-3">Assigned IP</th>
                <th scope="col" className="p-3">Endpoint</th>
                <th scope="col" className="p-3">Last Handshake</th>
                <th scope="col" className="p-3">Transfer (Tx / Rx)</th>
                <th scope="col" className="p-3">Status</th>
                <th scope="col" className="p-3 pr-4 text-right">Mobile Provision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)] font-mono text-[var(--theme-text)]">
              {peers.map((peer) => (
                <tr key={peer.id} className="hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)]">
                  <td className="p-3 pl-4 font-bold text-[var(--theme-text)] font-sans flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        peer.status === 'connected' ? 'bg-[var(--theme-accent)] motion-safe:animate-pulse' : 'bg-[var(--theme-text-muted)]'
                      }`}
                    />
                    {peer.name}
                  </td>
                  <td className="p-3 text-cyan-400 font-semibold">{peer.allowedIps}</td>
                  <td className="p-3 text-[var(--theme-text-muted)]">{peer.endpoint}</td>
                  <td className="p-3 text-[var(--theme-text)] font-sans">{peer.lastHandshake}</td>
                  <td className="p-3 text-[var(--theme-text-muted)] text-[11px]">
                    {peer.txBytes} / {peer.rxBytes}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-sans font-bold uppercase ${
                        peer.status === 'connected'
                          ? 'bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]'
                          : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)]'
                      }`}
                    >
                      {peer.status}
                    </span>
                  </td>
                  <td className="p-3 pr-4 text-right">
                    <button
                      onClick={() => setSelectedQrPeer(peer)}
                      className="px-2.5 py-1 rounded bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] hover:text-[var(--theme-text)] text-xs font-sans inline-flex items-center gap-1.5 transition-colors border border-[var(--theme-border)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                    >
                      <QrCode className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
                      <span>QR Config</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Headscale Mesh Topology Visualizer */}
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm text-[var(--theme-text)] flex items-center gap-2">
              <Network className="w-4 h-4 text-[var(--theme-accent)]" />
              <span>Headscale Zero-Trust Mesh Fabric</span>
            </h3>
            <p className="text-xs text-[var(--theme-text-muted)]">
              Coordinated direct peer-to-peer WireGuard mesh without centralized bottleneck routing.
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
            DERP Relays: 3 Active
          </span>
        </div>

        {/* Mesh Visualizer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[var(--theme-text)]">Central Hub: axonwall-core</span>
              <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)]" />
            </div>
            <div className="text-xs font-mono text-[var(--theme-accent)]">Mesh IP: 100.64.0.1</div>
            <div className="text-[11px] text-[var(--theme-text-muted)]">Routes: 192.168.100.0/24 (Subnet Router)</div>
            <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] inline-block border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]">
              Exit Node Available
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[var(--theme-text)]">MacBook-M3 (Remote)</span>
              <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)]" />
            </div>
            <div className="text-xs font-mono text-cyan-400">Mesh IP: 100.64.0.14</div>
            <div className="text-[11px] text-[var(--theme-text-muted)]">Direct WireGuard P2P (UDP NAT traversal)</div>
            <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-card)] text-[var(--theme-text)] inline-block">
              tag:admin • 14ms Latency
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[var(--theme-text)]">Kubernetes-Cluster-Pod</span>
              <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)]" />
            </div>
            <div className="text-xs font-mono text-cyan-400">Mesh IP: 100.64.0.88</div>
            <div className="text-[11px] text-[var(--theme-text-muted)]">P2P Link • Tailscale Operator</div>
            <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--theme-card)] text-[var(--theme-text)] inline-block">
              tag:workload • 3ms Latency
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Modal Simulation */}
      {selectedQrPeer && (
        <div className="fixed inset-0 z-50 bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] backdrop-blur-sm flex items-center justify-center p-4">
          <div
            ref={qrModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl"
          >
            <h3 id="qr-modal-title" className="font-bold text-base text-[var(--theme-text)]">Mobile WireGuard Profile</h3>
            <p className="text-xs text-[var(--theme-text-muted)]">
              Demo placeholder — not a scannable QR code. On a real appliance, scanning the code in the
              WireGuard app would provision {selectedQrPeer.name}.
            </p>

            {/* Demo placeholder graphic — deliberately not a scannable QR code */}
            <div className="w-48 h-48 mx-auto bg-white p-3 rounded-xl flex flex-col items-center justify-center">
              <div className="w-40 h-40 border-4 border-[var(--theme-border)] grid grid-cols-6 grid-rows-6 gap-0.5 p-1 bg-white">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${(i * 7 + 3) % 2 === 0 ? 'bg-black' : 'bg-transparent'} rounded-xs`}
                  />
                ))}
              </div>
            </div>
            <p className="text-[11px] font-medium text-[var(--theme-text-muted)]">
              Demo placeholder graphic — not a scannable QR code.
            </p>

            <div className="text-left bg-[var(--theme-bg)] p-3 rounded-lg border border-[var(--theme-border)] text-xs font-mono">
              <div className="text-[var(--theme-text-muted)] text-[10px]">Client Address:</div>
              <div className="text-[var(--theme-accent)] font-bold">{selectedQrPeer.allowedIps}</div>
              <div className="text-[var(--theme-text-muted)] text-[10px] mt-1">Endpoint:</div>
              <div className="text-[var(--theme-text)]">vpn.axonwall.corp:51820</div>
            </div>

            <button
              onClick={() => setSelectedQrPeer(null)}
              className="w-full py-2 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold text-xs focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
