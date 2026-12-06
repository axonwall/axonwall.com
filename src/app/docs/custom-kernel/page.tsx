// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/custom-kernel.mdx';

export const metadata: Metadata = {
  title: 'Custom Hardened Kernels (Universal & Hardware-Stripped) | Axonwall Documentation',
  description: 'Architecture, KSPP hardening matrix, Kubernetes/OpenZFS/nftables/eBPF compatibility, hardware detection, and safe rollback workflows for Axonwall Linux 6.12 LTS kernels.',
  alternates: { canonical: canonicalDocsUrl('/custom-kernel') },
};

export default function CustomKernelGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
