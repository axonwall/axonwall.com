// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/deployment-architectures.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Deployment Architectures | Axonwall Documentation',
  description:
    'Tier comparison for Axonwall deployments: home-lab all-in-one, midrange cluster, and production data center HA.',
  alternates: { canonical: canonicalDocsUrl('/deployment-architectures') },
};

export default function DeploymentArchitecturesGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
