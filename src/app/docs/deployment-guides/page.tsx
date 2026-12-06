// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/deployment-guides.mdx';

export const metadata: Metadata = {
  title: 'Deployment Topologies: Home-Lab, Midrange & Production Data Center | Axonwall Documentation',
  description: 'Step-by-step deployment architectures for Axonwall: Single-Host Home-Lab All-in-One with virtualized Edge UKI (zeus), Midrange Cluster with Vault & K3s/Storage nodes, and Production Data Center 4-Zone HA.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides') },
};

export default function DeploymentGuidesGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
