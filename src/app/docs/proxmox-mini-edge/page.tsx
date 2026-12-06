// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/proxmox-mini-edge.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Mini EFI Edge NGFW on Proxmox VE | Axonwall Documentation',
  description:
    'Step-by-step guide to deploying a disaggregated two-VM security architecture on Proxmox VE: a Mini EFI Edge NGFW UKI (VM 100) controlled by an internal full Axonwall Hub VM (VM 101).',
  alternates: { canonical: canonicalDocsUrl('/proxmox-mini-edge') },
};

export default function ProxmoxMiniEdgeGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
