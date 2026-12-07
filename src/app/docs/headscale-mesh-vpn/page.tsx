// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/headscale-mesh-vpn.mdx';

export const metadata: Metadata = {
  title: 'Multi-DC Headscale Mesh VPN & HA Coordination | Axonwall Documentation',
  description:
    'Step-by-step guide to deploying a sovereign, HA Headscale coordination server with always-on WAN exposure, site-to-site Axonwall subnet routers, and roaming client access across multiple data centers.',
  alternates: { canonical: canonicalDocsUrl('/headscale-mesh-vpn') },
};

export default function HeadscaleMeshVpnGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
