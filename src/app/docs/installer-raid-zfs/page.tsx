// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import { RELEASE_TAG, RELEASE_VERSION } from '@/lib/release';
import Guide from '@docs/content/docs/installer-raid-zfs.mdx';

export const metadata: Metadata = {
  title: 'Next-Gen Installer, Multi-Disk RAID, LUKS2+TPM2, Btrfs & ZFSBootMenu | Axonwall Documentation',
  description: `Documentation for Axonwall ${RELEASE_TAG} bare-metal installation: axonwall-console --install Express/Custom TUI, --unattended automation, 4 unified editions (axonwall, minimal, vault, k3s-storage), [P] Curated Starter Packs (starter-packs.seed), Smart Disk Tiering, LUKS2 + TPM 2.0 PCR 0+2+7 auto-unlock, Btrfs + Snapper Root RAID-1, and ZFSBootMenu v3.1.0 Boot Environments.`,
  alternates: { canonical: canonicalDocsUrl('/installer-raid-zfs') },
};

export default function InstallerRaidZfsGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
