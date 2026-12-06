// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@docs/content/docs/hardware-telemetry.mdx';

export const metadata: Metadata = {
  title: 'Hardware Telemetry, Optical DOM & Console Command Runner | Axonwall Documentation',
  description: `Comprehensive hardware telemetry and shell access documentation for Axonwall ${RELEASE_TAG}: Linux HWMON chassis sensor telemetry, SFP+/QSFP optical DOM transceiver monitoring, RBAC Console Command Runner, KVM noVNC consoles, and SSH/serial TUI.`,
  alternates: { canonical: canonicalDocsUrl('/hardware-telemetry') },
};

export default function HardwareTelemetryGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
