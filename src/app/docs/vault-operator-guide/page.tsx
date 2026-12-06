// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/vault-operator-guide.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Vault Edition — Operator Guide | Axonwall Documentation',
  description:
    'Operator guide for the Vault Edition immutable backup appliance: credentials, Kopia and restic setup, retention changes, restore drills, and the caveats that define what the vault does not protect against.',
  alternates: { canonical: canonicalDocsUrl('/vault-operator-guide') },
};

export default function VaultOperatorGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
