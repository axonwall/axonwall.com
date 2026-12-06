// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/modular-architecture.mdx';

export const metadata: Metadata = {
  title: 'Lean Core & Modular Plugin Architecture: 5 Core Roles & 42 Extensions | Axonwall Documentation',
  description: 'Comprehensive documentation for Axonwall Lean Router/NGFW Core defaults (5 Core Roles + 42 opt-in Extension Plugins = 47 manifests), Zero-Role minimal edition, 4 Curated Starter Packs, on-demand ai-copilot & offline docs-portal, Air-Gapped Plugin Cache, and upgrade preservation.',
  alternates: { canonical: canonicalDocsUrl('/modular-architecture') },
};

export default function ModularArchitectureGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
