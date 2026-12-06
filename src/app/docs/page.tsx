// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import IndexGuide from '@docs/content/docs/index.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Documentation | Overview & Quickstart',
  description:
    `Comprehensive documentation for Axonwall ${RELEASE_TAG}: Lean Router/NGFW Core (47 plugins & 4 Curated Starter Packs), Linux 6.12 LTS nftables firewall, Super-Slim Edge NGFW UEFI UKI, NetFlow/IPFIX/sFlow Collector Studio, NetBox/LibreNMS/Topology Studio, Blackbox eBPF Threat-LLM Harvester, Custom Hardened Kernels, ZFSBootMenu & Btrfs + Snapper Root, Minimal Edition, Air-Gapped Plugin Cache, KVM/LXC Hypervisor, Browser K9s, Vigilante Autonomous SOC, On-Demand AI Copilot & Offline Docs Portal, 2-Host High Availability, Ghost-in-the-Ring rootkit hunter, and Post-Quantum Rosenpass VPN.`,
  // Canonical URL decision (Dec 5, 2026): axonwall.com/docs stays canonical.
  // docs.axonwall.com is this repo's own deploy target; its pages point at
  // the corresponding axonwall.com/docs path. No hard redirect in this PR.
  alternates: { canonical: canonicalDocsUrl('/') },
};

export default function DocsHome() {
  return (
    <div className="mdx-content">
      <IndexGuide />
    </div>
  );
}
