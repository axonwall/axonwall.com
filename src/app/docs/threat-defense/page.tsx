import React from 'react';
import Link from 'next/link';
import { ShieldAlert, Globe, Ban, Radio, CheckCircle2, Zap, Layers } from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: 'Threat Defense & DNS Sinkhole | Axonwall Documentation',
  description:
    'Deep-dive into Axonwall Threat Defense: Dynamic IP blocklists with CIDR interval minimization, Unbound DNS RPZ sinkhole with subdomain pruning, Suricata 7+ IPS, and CrowdSec.',
};

export default function ThreatDefenseDocPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Perimeter Security • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Threat Defense &amp; DNS Intelligence
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Axonwall implements a multi-layered perimeter security engine combining core XDP volumetric flood mitigation, dynamic <code className="text-[var(--theme-accent-hover)] font-mono">nftables</code> IP blocklist &amp; GeoIP sets, an autonomous <code className="text-[var(--theme-text)] font-mono">Unbound RPZ</code> DNS sinkhole, plus opt-in Suricata 7+ IPS (<code className="font-mono text-[var(--theme-text)]">suricata-ids</code>) and CrowdSec (<code className="font-mono text-[var(--theme-text)]">crowdsec-bouncer</code>) via the <code className="font-mono text-[var(--theme-accent-hover)]">enterprise-ngfw</code> Starter Pack.
        </p>
      </div>

      {/* Dynamic Threat Feeds */}
      <section id="threat-feeds" className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Globe className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Dynamic Threat Feeds, XDP DDoS Drop &amp; nftables Interval Sets
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Traditional firewalls update aliases by reloading thousands of individual packet filter rules, exhausting CPU and causing micro-outages. Axonwall combines Ring-0 <strong>Dual-Stack IPv4/IPv6 + 802.1Q/802.1ad QinQ VLAN XDP fast-drop</strong> (autonomously dropping external flood source IPs exceeding <code className="text-[var(--theme-accent-hover)] font-mono">50,000 pps</code> or monotonic TTL-bounded <code className="text-[var(--theme-accent-hover)] font-mono">blocklist_map</code> / <code className="text-[var(--theme-accent-hover)] font-mono">blocklist6_map</code> entries in driver NIC memory before <code className="text-[var(--theme-text)] font-mono">sk_buff</code> allocation) with aggregated intelligence feeds (Spamhaus DROP, AbuseIPDB, FireHOL, Emerging Threats) compiled into high-performance Linux kernel <code className="text-[var(--theme-accent-hover)] font-mono">interval sets</code>.
        </p>

        <section id="cidr-optimization" className="space-y-4">
          <h3 className="text-base font-semibold text-[var(--theme-text)]">CIDR Normalization &amp; Interval Minimization</h3>
          <p className="text-xs text-[var(--theme-text)] leading-relaxed">
            Raw threat feeds frequently contain redundant, overlapping, or fragmented IP allocations. Axonwall&apos;s feed compiler runs an intelligent normalization algorithm:
          </p>
          <ul className="list-disc list-inside text-xs text-[var(--theme-text)] space-y-1.5 ml-2">
            <li><strong>Syntax Sanitization:</strong> Validates IPv4 and IPv6 CIDRs, dropping malformed entries.</li>
            <li><strong>Subsumption Pruning:</strong> Automatically collapses child subnets into parent CIDRs (e.g., <code className="text-[var(--theme-text)]">198.51.100.0/24</code> absorbs <code className="text-[var(--theme-text)]">198.51.100.128/25</code>).</li>
            <li><strong>Contiguous Coalescing:</strong> Adjacent matching prefixes are combined into supernets.</li>
          </ul>

          <CodeBlock
            title="Kernel Set Definition"
            language="nftables"
            code={`table inet axonwall {
  # Interval set with auto-merge hardware tree lookup
  set threat_feed_ips {
    type ipv4_addr
    flags interval
    auto-merge
    elements = {
      1.10.16.0/20,
      1.19.0.0/16,
      14.136.0.0/15
    }
  }

  chain prerouting {
    type filter hook prerouting priority -150; policy accept;
    # Instant kernel-level packet drop before conntrack state creation
    ip saddr @threat_feed_ips counter drop
    ip daddr @threat_feed_ips counter drop
  }
}`}
          />
        </section>
      </section>

      {/* DNS Sinkhole & RPZ */}
      <section id="dns-sinkhole" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Ban className="w-6 h-6 text-[var(--theme-accent-hover)]" /> DNS Sinkhole &amp; Unbound RPZ Compiler
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Malware, phishing, and ad-tracking domains are neutralized at the DNS query resolution stage before any TCP/UDP connection can be initialized. Configured under <code className="text-[var(--theme-accent-hover)] font-mono">dns.blocklist</code> in <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/services.yaml</code>, Axonwall compiles domain blocklists into native <strong>Response Policy Zone (RPZ)</strong> format according to RFC 7766.
        </p>

        <section id="subdomain-pruning" className="space-y-4">
          <h3 className="text-base font-semibold text-[var(--theme-text)]">Subdomain Pruning Optimization</h3>
          <p className="text-xs text-[var(--theme-text)] leading-relaxed">
            Public blocklists often contain hundreds of thousands of redundant subdomains (e.g. <code className="text-[var(--theme-text)]">tracker.ads.evil.com</code> alongside <code className="text-[var(--theme-text)]">evil.com</code>). Axonwall&apos;s RPZ compiler prunes these redundant entries, reducing memory consumption by over 65%:
          </p>

          <CodeBlock
            title="/etc/axonwall/services.yaml — Unbound DNS Blocklist & RPZ Sinkhole"
            language="yaml"
            code={`dns:
  enabled: true
  dnssec: true
  blocklist:
    enabled: true
    refreshIntervalHours: 12
    feeds:
      - name: stevenblack-hosts
        url: https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts
        enabled: true
      - name: urlhaus-rpz
        url: https://urlhaus.abuse.ch/downloads/rpz/
        enabled: true
    allowlistDomains:
      - telemetry.microsoft.com
    customBlockedDomains:
      - malware-c2.com
      - phishing-login.net`}
          />

          <CodeBlock
            title="/etc/unbound/zones/axonwall-sinkhole.zone"
            language="zonefile"
            code={`$TTL 300
@ IN SOA localhost. hostmaster.axonwall.local. (
  2026101301 ; serial
  3600       ; refresh
  1800       ; retry
  604800     ; expire
  300        ; minimum
)
@ IN NS localhost.

; Strict allowlist overrides (rpz-passthru.)
telemetry.microsoft.com CNAME rpz-passthru.
*.telemetry.microsoft.com CNAME rpz-passthru.

; Sinkholed malware and tracking domains (NXDOMAIN redirect)
malware-c2.com CNAME .
*.malware-c2.com CNAME .
phishing-login.net CNAME .
*.phishing-login.net CNAME .`}
          />

          <Callout type="tip" title="Unbound Integration">
            Axonwall configures Unbound with <code className="text-[var(--theme-accent-hover)] font-mono">module-config: &quot;respip validator iterator&quot;</code>, allowing microsecond local interception without external upstream DNS latency.
          </Callout>
        </section>
      </section>

      {/* Suricata & CrowdSec */}
      <section id="suricata-crowdsec" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Radio className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Suricata 7+ IPS, CrowdSec &amp; GeoIP (/etc/axonwall/security.yaml)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <h3 className="font-bold text-[var(--theme-text)] text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[var(--theme-accent-hover)]" /> Suricata 7+ Deep Packet Inspection
            </h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Operates in inline IPS or IDS mode utilizing Linux AF_PACKET multi-queue ring buffers with eBPF/XDP hardware bypass. Inspects application payloads, TLS SNI/JA4 fingerprints, and detects protocol anomalies at line-rate.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <h3 className="font-bold text-[var(--theme-text)] text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-[var(--theme-accent-hover)]" /> CrowdSec Community Cyber Defense
            </h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Analyzes authentication logs and firewall drop events using behavioral heuristics (SSH brute-force, web port scanning, API credential stuffing) and injects dynamic remediation bans directly into <code className="text-[var(--theme-text)] font-mono">nftables</code> sets.
            </p>
          </div>
        </div>

        <CodeBlock
          title="/etc/axonwall/security.yaml — Suricata IPS, CrowdSec & GeoIP Policy"
          language="yaml"
          code={`suricata:
  enabled: true
  mode: ips
  interfaces:
    - wan
    - lan
  rulesetAutoUpdate: true

crowdsec:
  enabled: true
  bouncerEnabled: true
  banDurationSeconds: 14400
  collections:
    - crowdsecurity/linux
    - crowdsecurity/sshd
    - crowdsecurity/http-cve

geoip:
  enabled: true
  mode: blocklist
  countries:
    - KP
    - IR
  applyToInterfaces:
    - wan`}
        />

        <Callout type="info" title="Autonomous AI Tactical Leases &amp; Ring-0 XDP Fast-Drop via MCP">
          Security operations agents and LLM SecOps workflows can issue both <strong>TTL-bounded nftables IP blackhole / DNS sinkhole leases</strong> and <strong>pre-sk_buff Dual-Stack IPv4/IPv6 + LPM Trie CIDR XDP_DROP bans</strong> (<code className="font-mono text-[var(--theme-accent-hover)]">mcp_xdp_fast_drop</code> / <code className="font-mono text-[var(--theme-accent-hover)]">axonwallctl ebpf xdp-drop</code>) with built-in RFC 1918 &amp; management-session anti-lockout guards through the 25-tool Axonwall MCP server. See{' '}
          <Link href="/docs/mcp-ai-control" className="font-mono text-[var(--theme-accent-hover)] underline">/docs/mcp-ai-control</Link> for full tool schemas and lease lifecycles.
        </Callout>
      </section>
    </div>
  );
}
