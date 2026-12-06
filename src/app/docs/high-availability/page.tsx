// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/high-availability.mdx';

export const metadata: Metadata = {
  title: 'High Availability (HA), 2-Host Setup Guide & conntrackd Sync | Axonwall Documentation',
  description:
    'Complete step-by-step guide to configuring two Axonwall hosts in an enterprise Active/Passive High Availability cluster: Keepalived VRRP, conntrackd FTFW state sync, HA PKI mTLS enrollment, Chrony NTP peering, OpenLDAP syncrepl, SQLite WAL streaming, ZFS Send/Recv, and 2-node K3s HA.',
  alternates: { canonical: canonicalDocsUrl('/high-availability') },
};

export default function HighAvailabilityGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
