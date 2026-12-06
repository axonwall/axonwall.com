// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@docs/content/docs/deployment-guides-homelab-all-in-one.mdx';

export const metadata: Metadata = {
  title: 'Home-Lab All-in-One Setup Guide (Virtualized UKI zeus + Full Stack) | Axonwall Documentation',
  description: 'Complete step-by-step guide to deploying Axonwall on a single host (ichabod) with a virtualized Edge UKI perimeter firewall (zeus, 10.11.5.3 / VIP 10.11.5.1), ZFS NAS, K3s, VPN, and automatic Keepalived failover.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides/homelab-all-in-one') },
};

export default function DeploymentGuidesHomelabAllInOneGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
