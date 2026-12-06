// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@docs/content/docs/edge-uki-ngfw.mdx';

export const metadata: Metadata = {
  title: 'Super-Slim Edge NGFW (Single-File UEFI UKI & Pure-Go PID 1) | Axonwall Documentation',
  description: 'Technical documentation for the Axonwall Super-Slim Edge NGFW: a zero-surface, stateless UEFI Unified Kernel Image (UKI) running axonwall-satellite as pure-Go PID 1 with CONFIG_MODULES=n, pure-Go Cloud-Init, Dual-Stack IPv6, and Active-Standby Edge HA.',
  alternates: { canonical: canonicalDocsUrl('/edge-uki-ngfw') },
};

export default function EdgeUkiNgfwGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
