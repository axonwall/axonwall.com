// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/threat-harvester.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Blackbox: eBPF Threat-LLM Harvester | Axonwall Documentation',
  description: 'Architecture, pre-disk DLP privacy guardrails, Crypto-PAn anonymization, multi-oracle labeling, and Dual-Track SFT/RLVR JSONL + Apache Parquet corpus export for ebpf-threat-harvester.',
  alternates: { canonical: canonicalDocsUrl('/threat-harvester') },
};

export default function ThreatHarvesterGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
