// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/mcp-ai-control.mdx';

export const metadata: Metadata = {
  title: 'MCP Security AI Control Plane & Guardrailed Tactical Response | Axonwall Documentation',
  description: 'Technical documentation for the Axonwall Model Context Protocol (MCP) Server: disabled-by-default kill switch, 16 cryptographic scopes, 18 read-only MCP resources, 29 guardrailed MCP tools across Firewall, Observability, Linux 6.9+ BPF_TOKEN_CREATE eBPF + LPM CIDR/SYN-Flood XDP, KVM/LXC Virtualization, K3s Kubernetes, OpenZFS NAS, and 9-Vendor Migration.',
  alternates: { canonical: canonicalDocsUrl('/mcp-ai-control') },
};

export default function McpAiControlGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
