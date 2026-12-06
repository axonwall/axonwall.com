// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/vigilante-cyber-ops.mdx';

export const metadata: Metadata = {
  title: 'Vigilante Cyber Defense, Autonomous SOC & SOAR | Axonwall Documentation',
  description: 'Technical documentation for Vigilante Cyber Defense (core-vigilante): 12 modular K3s security packages, priority -10 nftables SOAR containment, Shannon-entropy ransomware pod freeze, honeytoken deception mesh, ZFS Merkle evidence vault, multi-node CTI federation, and the 106-tool Vigilante MCP server.',
  alternates: { canonical: canonicalDocsUrl('/vigilante-cyber-ops') },
};

export default function VigilanteCyberOpsGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
