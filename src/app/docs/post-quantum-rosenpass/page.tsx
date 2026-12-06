// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/post-quantum-rosenpass.mdx';

export const metadata: Metadata = {
  title: 'Post-Quantum Rosenpass Dual-KEM WireGuard VPN | Axonwall Documentation',
  description: 'Protect site-to-site and mesh VPN tunnels against Harvest-Now-Decrypt-Later (HNDL) quantum adversaries using Rosenpass Dual-KEM (Classic McEliece 460896 + ML-KEM-512 / Kyber-512) with in-kernel Linux WireGuard.',
  alternates: { canonical: canonicalDocsUrl('/post-quantum-rosenpass') },
};

export default function PostQuantumRosenpassGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
