import React from 'react';
import Link from 'next/link';
import { KeyRound, Shield, Lock, RefreshCw, Network, Terminal, Zap } from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: 'Post-Quantum Rosenpass Dual-KEM WireGuard VPN | Axonwall Documentation',
  description:
    'Protect site-to-site and mesh VPN tunnels against Harvest-Now-Decrypt-Later (HNDL) quantum adversaries using Rosenpass Dual-KEM (Classic McEliece 460896 + ML-KEM-512 / Kyber-512) with in-kernel Linux WireGuard.',
};

export default function PostQuantumRosenpassDocPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Post-Quantum Cryptography (PQC) • Hybrid Dual-KEM &amp; Mesh VPN • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Post-Quantum Rosenpass Dual-KEM WireGuard Mesh
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Defend critical site-to-site and SD-Branch tunnels against <strong>Harvest Now, Decrypt Later (HNDL)</strong>{' '}
          quantum adversaries. Axonwall&apos;s <code className="text-[var(--theme-accent-hover)] font-mono">rosenpass</code> plugin pairs
          user-space <strong>Classic McEliece 460896</strong> (code-based KEM) and <strong>ML-KEM-512 (Kyber-512)</strong>{' '}
          (lattice-based KEM) with the ultra-fast in-kernel Linux <code className="text-[var(--theme-text)] font-mono">WireGuard</code>{' '}
          data plane.
        </p>
      </div>

      {/* Why Hybrid Post-Quantum WireGuard */}
      <section id="architecture" className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <KeyRound className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 1. Why Classical X25519 Needs a Dual-KEM Upgrade
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Standard WireGuard uses the Noise_IKpsk2 handshake over <code className="text-[var(--theme-text)] font-mono">Curve25519</code>{' '}
          (ECDHE) and encrypts transport packets with <code className="text-[var(--theme-accent-hover)] font-mono">ChaCha20-Poly1305</code>.
          While symmetric 256-bit <code className="text-[var(--theme-text)] font-mono">ChaCha20</code> remains resistant to Grover&apos;s
          quantum search algorithm, <code className="text-rose-400 font-mono">X25519</code> elliptic-curve key agreement
          is vulnerable to Shor&apos;s algorithm on a Cryptographically Relevant Quantum Computer (CRQC).
        </p>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          By feeding a continuously rotated 256-bit Post-Quantum Pre-Shared Key (<code className="text-[var(--theme-accent-hover)] font-mono">PSK</code>)
          derived from two orthogonal mathematical families—<strong>Classic McEliece 460896</strong> (Goppa codes) and{' '}
          <strong>ML-KEM-512 (Kyber-512)</strong> (Module-LWE lattices)—directly into the kernel WireGuard interface every 120 seconds (via anonymous in-RAM <code className="text-[var(--theme-text)] font-mono">memfdSecret</code> descriptors so ephemeral PSKs never touch disk),
          Axonwall achieves post-quantum forward secrecy and fail-closed boot protection (<code className="text-[var(--theme-text)] font-mono">failClosedBootGuard: true</code>) without sacrificing a single megabit of in-kernel WireGuard
          throughput.
        </p>

        <CodeBlock
          title="Hybrid Rosenpass Dual-KEM + Kernel WireGuard Architecture"
          language="text"
          code={`+-------------------------------------------------------------------------+
|  USERSPACE CONTROL PLANE: rosenpass daemon (UDP :9999)                  |
|  • Classic McEliece 460896 (Code-Based KEM — 524 KB Static Public Key)  |
|  • ML-KEM-512 / Kyber-512 (Lattice-Based Ephemeral KEM)                 |
|  • Blake2b Key Derivation -> Rotates 256-bit PSK every 120s (memfd)     |
+------------------------------------+------------------------------------+
                                     | wg set wg0 peer <PUB> preshared-key
                                     v
+-------------------------------------------------------------------------+
|  LINUX KERNEL DATA PLANE: wireguard.ko (UDP :51820)                     |
|  • Noise_IKpsk2 (X25519 + Rosenpass PQ-PSK, fail-closed boot guard)     |
|  • ChaCha20-Poly1305 SIMD / AVX-512 Wire-Speed Packet Encryption        |
+-------------------------------------------------------------------------+`}
        />
      </section>

      {/* Step-by-Step Configuration */}
      <section id="configuration" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Lock className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 2. Configuring Post-Quantum Rosenpass Peers
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Enable the <code className="text-[var(--theme-accent-hover)] font-mono">rosenpass</code> plugin via{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">sudo axonwallctl plugin enable rosenpass</code> (or in{' '}
          <Link href="/system/plugins" className="text-[var(--theme-accent-hover)] underline">/system/plugins</Link>), then declare your Rosenpass
          listener and peers under <code className="text-[var(--theme-accent-hover)] font-mono">rosenpass:</code> inside{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/vpn.yaml</code>:
        </p>

        <CodeBlock
          title="/etc/axonwall/vpn.yaml — RosenpassConfigSchema"
          language="yaml"
          code={`rosenpass:
  enabled: true
  listenPort: 9999
  listenAddresses:
    - 0.0.0.0:9999
  wgDevice: wg0
  verbosity: Quiet
  rekeyIntervalSeconds: 120
  failClosedBootGuard: true
  memfdSecret: true
  publicKeyPath: /etc/rosenpass/pq.pk
  secretKeyPath: /etc/rosenpass/pq.sk
  peers:
    - name: hq-zurich-core01
      wgPeerPublicKey: 7xK9pL2mN4qR8sT1vW3xY5zA7bC9dE1fG3hJ5kL7mN0=
      endpoint: 198.51.100.10:9999
      pqPublicKeyPath: /etc/rosenpass/peers/hq-zurich-core01.pq.pk`}
        />

        <Callout type="tip" title="Three Ways to Manage Rosenpass Keys & Peers">
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Web Console:</strong> Navigate to{' '}
              <Link href="/vpn/rosenpass" className="font-mono text-[var(--theme-accent-hover)] underline">/vpn/rosenpass</Link> to
              generate Classic McEliece 460896 + ML-KEM-512 keypairs, export peer public keys, and monitor live PSK rotation epochs.
            </li>
            <li>
              <strong>Neovim Super Configurator &amp; Standalone TUI:</strong> Run{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">axonwall-config vpn</code> to edit{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/vpn.yaml</code>, or launch{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">axonwall-tui</code> and open Tab{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">[5] Services &amp; PQ</code> (press <code className="font-mono text-[var(--theme-accent-hover)]">[g]</code> for PQ keypair generation, or <code className="font-mono text-[var(--theme-accent-hover)]">[w]</code> to isolate/cycle the target WireGuard interface such as <code className="font-mono">wg6</code>). In the Web Console (<strong>VPN → Rosenpass</strong>), use <strong>+ Isolate WG</strong> to create a dedicated WireGuard interface so <code className="font-mono">wg0</code> remains an untouched recovery path.
            </li>
            <li>
              <strong>CLI Verification:</strong> Run{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">sudo systemctl status axonwall-rosenpass</code> and{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">sudo wg show wg0</code> to confirm active <code className="font-mono">preshared key: (hidden)</code>{' '}
              injection.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Headscale WAN Invite Access & Port Knocking */}
      <section id="headscale-wan-invites" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Network className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 3. Headscale Mesh VPN: Hardened WAN Invites &amp; Stateful Port Knocking
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Onboard remote users to your private Headscale WireGuard mesh directly from the WAN without exposing the
          Axonwall Admin Console (<code className="font-mono text-rose-300">/login</code>,{' '}
          <code className="font-mono text-rose-300">/lobby</code>, or <code className="font-mono text-rose-300">/vpn</code>).
          When <code className="text-[var(--theme-accent-hover)] font-mono">headscale.wanInvite.enabled</code> is active in{' '}
          <code className="text-[var(--theme-text)] font-mono">/etc/axonwall/vpn.yaml</code> (or{' '}
          <Link href="/vpn/mesh" className="text-[var(--theme-accent-hover)] underline">/vpn/mesh</Link>), Axonwall layers five defenses automatically:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-accent-hover)] text-sm">SNI-Pinned HAProxy Allowlist + Auto-Closing Window</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Dedicated TLS frontend <code className="font-mono text-[var(--theme-text)]">fe_headscale_wan_invite</code> pins
              both TLS SNI and HTTP <code className="font-mono text-[var(--theme-text)]">Host</code>, sanitizes forwarding
              headers, rejects traversal patterns, and issues <code className="font-mono text-rose-300">http-request silent-drop</code>{' '}
              for everything outside <code className="font-mono text-[var(--theme-accent-hover)]">/invite/*</code>, static assets, and{' '}
              <code className="font-mono text-[var(--theme-accent-hover)]">/api/v1/vpn/mesh/invites/&#123;preview,redeem&#125;</code>. With{' '}
              <code className="font-mono text-[var(--theme-text)]">autoWindow: true</code>, <code className="font-mono text-[var(--theme-text)]">HeadscaleWanGateManager</code>{' '}
              opens <code className="font-mono text-[var(--theme-accent-hover)]">headscale_wan_window_ports</code> in{' '}
              <code className="font-mono text-[var(--theme-text)]">nftables</code> only while unexpired pending invites exist (zero open WAN ports at rest).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-amber-400 text-sm">Kernel Port Knocking, Out-of-Band PIN &amp; Single-Page Setup</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Enable optional kernel-native UDP or TCP SYN port knocking (<code className="font-mono text-[var(--theme-text)]">headscale_knock_s*</code>{' '}
              → <code className="font-mono text-[var(--theme-text)]">headscale_knock_allow_v4/v6</code>), optional{' '}
              <code className="font-mono text-[var(--theme-text)]">allowedCidrs</code> restrictions, and scrypt-hashed 6-digit{' '}
              <code className="font-mono text-amber-300">requirePin</code> codes (auto-revoking the invite after 5 wrong guesses).
              Redemption renders the <code className="font-mono text-[var(--theme-accent-hover)]">tailscale up --login-server=... --authkey=...</code>{' '}
              command and scannable QR code directly on <code className="font-mono text-[var(--theme-text)]">/invite/[token]</code>.
            </p>
          </div>
        </div>

        <CodeBlock
          title="/etc/axonwall/vpn.yaml — Headscale WAN Invite & Stateful Port Knocking"
          language="yaml"
          code={`headscale:
  enabled: true
  magicDnsDomain: tailnet.example.com
  serverUrl: https://vpn.example.com
  wanInvite:
    enabled: true
    hostname: join.example.com
    bindPort: 8443
    certName: hub
    autoWindow: true
    requirePin: true
    allowedCidrs: []
    exposeHeadscaleControl: false
    portKnocking:
      enabled: true
      protocol: udp
      sequence: [41821, 52913, 38477]
      stepTimeoutSec: 15
      openDurationSec: 900`}
        />
      </section>
    </div>
  );
}
