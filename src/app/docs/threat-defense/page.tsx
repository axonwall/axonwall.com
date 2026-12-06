// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/threat-defense.mdx';

export const metadata: Metadata = {
  title: 'Threat Defense & DNS Sinkhole | Axonwall Documentation',
  description: 'Deep-dive into Axonwall Threat Defense: Dynamic IP blocklists with CIDR interval minimization, Unbound DNS RPZ sinkhole with subdomain pruning, Suricata 7+ IPS, and CrowdSec.',
  alternates: { canonical: canonicalDocsUrl('/threat-defense') },
};

export default function ThreatDefenseGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
