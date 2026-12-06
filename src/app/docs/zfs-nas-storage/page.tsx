// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/zfs-nas-storage.mdx';

export const metadata: Metadata = {
  title: 'ZFS NAS Storage & Axonwall Vault Edition | Axonwall Documentation',
  description: 'Complete guide to configuring OpenZFS storage pools, Special NVMe VDEVs, Pool Checkpoints & TRIM, Native AES-256-GCM dataset encryption, Samba SMB3 with VSS/Time Machine mDNS/WSDD2, NFSv4 exports, iSCSI targets, rclone Cloud Sync, S.M.A.R.T. health, and Axonwall Vault SeaweedFS S3 Object-Lock COMPLIANCE storage.',
  alternates: { canonical: canonicalDocsUrl('/zfs-nas-storage') },
};

export default function ZfsNasStorageGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
