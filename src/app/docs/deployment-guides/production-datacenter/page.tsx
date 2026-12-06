// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@docs/content/docs/deployment-guides-production-datacenter.mdx';

export const metadata: Metadata = {
  title: 'Production Data Center HA Setup Guide (Dual Bare-Metal UKI + Dual Master HA + Vault + K3s) | Axonwall Documentation',
  description: 'Enterprise production data center guide for Axonwall: two bare-metal UKI perimeter firewalls (zeus-01/02) in HA, two full Axonwall configuration masters in 6-plane HA behind the firewall, one VLAN-isolated Vault host, and many K3s/storage hosts.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides/production-datacenter') },
};

export default function DeploymentGuidesProductionDatacenterGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
