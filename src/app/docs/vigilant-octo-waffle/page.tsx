import React from 'react';
import Link from 'next/link';
import { Shield, Layers, GitBranch, Lock, Cpu, Eye, Terminal, Server } from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: 'Vigilant Octo Waffle (VOW) GitOps & DevSecOps Stack | Axonwall Documentation',
  description:
    `Turnkey Zero-Trust K3s GitOps and DevSecOps on Axonwall ${RELEASE_TAG}: Argo CD / Flux, Gitea, Tekton, HashiCorp Vault, DefectDojo, Wazuh SIEM, Cilium eBPF, Tetragon, and zero-touch OpenLDAP RBAC.`,
};

export default function VigilantOctoWaffleDocPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          K3s SecOps &amp; DevSecOps Orchestration • Requires core-k3s • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Vigilant Octo Waffle (VOW) DevSecOps &amp; GitOps Platform
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Transform your Axonwall K3s cluster into a turnkey Zero-Trust GitOps factory. Enabling the{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">vigilant-octo-waffle</code> plugin (<code className="text-[var(--theme-text)] font-mono">sudo axonwallctl plugin enable vigilant-octo-waffle</code>) reconciles the{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">vow:</code> specification inside{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/k3s.yaml</code>—provisioning Argo CD or Flux, Gitea, Tekton, Vault, Wazuh, Cilium, Tetragon, Unbound split-horizon DNS records, and zero-touch OpenLDAP RBAC directly onto your appliance.
        </p>
      </div>

      {/* Section 1: VOW Stack */}
      <section id="vow-stack" className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <GitBranch className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 1. Vigilant Octo Waffle (<code className="font-mono text-[var(--theme-accent-hover)]">vow:</code> in <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/k3s.yaml</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          When <code className="text-[var(--theme-accent-hover)] font-mono">vow.enabled: true</code> is declared in{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/k3s.yaml</code>,{' '}
          <code className="text-[var(--theme-text)] font-mono">axonwalld</code> verifies that <code className="text-[var(--theme-accent-hover)] font-mono">core-k3s</code>{' '}
          is active, syncs wildcard/app records into Unbound (<code className="text-[var(--theme-text)] font-mono">syncUnboundDns: true</code>), mints internal TLS certificates (<code className="text-[var(--theme-text)] font-mono">localTlsMkcert: true</code>), and reconciles the GitOps CD runner (<code className="text-[var(--theme-text)] font-mono">argocd</code>, <code className="text-[var(--theme-text)] font-mono">flux</code>, or <code className="text-[var(--theme-text)] font-mono">both</code>):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <h3 className="font-bold text-[var(--theme-text)] text-sm">Argo CD / Flux + Gitea + Tekton</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Continuous GitOps reconciliation (<code className="text-[var(--theme-text)]">cdRunner: &apos;argocd&apos; | &apos;flux&apos; | &apos;both&apos;</code>) paired with self-hosted Gitea repositories, Tekton pipelines, Cosign signing, and SBOM attestation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <h3 className="font-bold text-[var(--theme-text)] text-sm">Vault, DefectDojo &amp; OpenLDAP RBAC</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Zero-touch <code className="text-[var(--theme-text)]">ldapAuth</code> auto-provisions the <code className="text-[var(--theme-accent-hover)] font-mono">svc-vow</code> bind account and <code className="text-[var(--theme-accent-hover)] font-mono">vow-admin</code>, <code className="text-[var(--theme-accent-hover)] font-mono">vow-operator</code>, and <code className="text-[var(--theme-accent-hover)] font-mono">vow-readonly</code> groups in embedded OpenLDAP.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <h3 className="font-bold text-[var(--theme-text)] text-sm">Cilium, Tetragon &amp; Wazuh SIEM</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              eBPF L7 service-mesh microsegmentation (Cilium), runtime process enforcement (Tetragon), and stateful Wazuh XDR/SIEM backed by <code className="text-[var(--theme-text)]">axonwall-zfs-local</code> or <code className="text-[var(--theme-text)]">axonwall-replicated-ha</code> volumes.
            </p>
          </div>
        </div>

        <CodeBlock
          title="/etc/axonwall/k3s.yaml — VowConfigSchema (vow:)"
          language="yaml"
          code={`vow:
  enabled: true
  cdRunner: argocd               # 'argocd' | 'flux' | 'both'
  domain: vow.axonwall.local
  gitRepoUrl: https://github.com/DeployCoop/vigilant-octo-waffle.git
  localTlsMkcert: true
  syncUnboundDns: true
  activePreset: enterprise-secops
  enabledApps:
    - gitea
    - tekton
    - vault
    - defectdojo
    - wazuh
    - cilium
    - tetragon
  appOverrides:
    wazuh:
      storageClass: axonwall-replicated-ha
    gitea:
      storageClass: axonwall-zfs-local
  ldapAuth:
    enabled: true
    bindAccountCn: svc-vow
    adminGroup: vow-admin
    operatorGroup: vow-operator
    readonlyGroup: vow-readonly`}
        />

        <Callout type="tip" title="Manage via Web Console or Neovim Super Configurator">
          Edit VOW presets, storage classes, and OpenLDAP group bindings in the Web Console or via{' '}
          <code className="font-mono text-[var(--theme-accent-hover)]">axonwall-config k3s</code> (editing <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/k3s.yaml</code>).
        </Callout>
      </section>

      {/* Section 2: Vigilante Cyber Operations */}
      <section id="vigilante-soc" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 2. Companion Role: Vigilante Autonomous SOC (<code className="font-mono text-[var(--theme-accent-hover)]">core-vigilante</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Paired with K3s and VOW, Axonwall&apos;s <code className="text-[var(--theme-accent-hover)] font-mono">core-vigilante</code> Core Role (<code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/vigilante.yaml</code>) provides autonomous SOC &amp; SOAR operations across BattleStation triage, Attack Graph correlation, Cyber Deception honeynets, Forensics evidence chains, and Purple Team MITRE ATT&amp;CK validation:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <div className="font-bold text-[var(--theme-text)] text-sm">BattleStation &amp; Attack Graph</div>
            <p className="text-[var(--theme-text-muted)]">
              Real-time lateral-movement blast-radius visualization correlating Suricata alerts, CrowdSec decisions, eBPF process trees, and K3s pod identity edges.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <div className="font-bold text-[var(--theme-text)] text-sm">Deception, Forensics, SOAR &amp; Purple Team</div>
            <p className="text-[var(--theme-text-muted)]">
              Deploy high-interaction decoy services, capture volatile memory/pcap evidence chains, and execute automated SOAR containment playbooks.
            </p>
          </div>
        </div>

        <Callout type="info" title="Full Vigilante Cyber Operations Documentation">
          Explore the complete architecture, <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/vigilante.yaml</code> schema, and SOAR runbooks in{' '}
          <Link href="/docs/vigilante-cyber-ops" className="font-mono text-[var(--theme-accent-hover)] underline">
            /docs/vigilante-cyber-ops
          </Link>
          .
        </Callout>
      </section>
    </div>
  );
}
