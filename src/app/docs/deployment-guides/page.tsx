import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Cpu,
  Shield,
  Server,
  ArrowRightLeft,
  Layers,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { Callout } from '../components/Callout';
import { TierComparisonCharts } from '../components/DeploymentCharts';
import { RELEASE_TAG } from '@/lib/release';
import homelabImg from './assets/homelab-all-in-one.png';
import midrangeImg from './assets/midrange-cluster.png';
import datacenterImg from './assets/production-datacenter.png';

export const metadata = {
  title: 'Deployment Topologies: Home-Lab, Midrange & Production Data Center | Axonwall Documentation',
  description:
    'Step-by-step deployment architectures for Axonwall: Single-Host Home-Lab All-in-One with virtualized Edge UKI (zeus), Midrange Cluster with Vault & K3s/Storage nodes, and Production Data Center 4-Zone HA.',
};

export default function DeploymentGuidesOverviewPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <Layers className="w-3.5 h-3.5" /> Reference Architectures • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Axonwall Deployment Topologies &amp; Step-by-Step Guides
        </h1>
        <p className="text-base text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Every Axonwall architecture separates the <strong className="text-[var(--theme-text)]">untrusted WAN edge</strong>{' '}
          from your <strong className="text-[var(--theme-text)]">control plane, identity directory, immutable backups, and storage/Kubernetes workloads</strong>.
          A stateless, memory-only UEFI Unified Kernel Image (<code className="text-[var(--theme-accent-hover)] font-mono">zeus</code>,{' '}
          <code className="font-mono text-[var(--theme-text)]">CONFIG_MODULES=n</code>, pure-Go PID 1) terminates ISP traffic, while one or two full Axonwall
          hosts behind the firewall manage configuration, DNS/DHCP, OpenLDAP, VPN, Vault backups, and K3s/OpenZFS infrastructure.
        </p>
      </div>

      {/* Design Philosophy */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-6 h-6 text-sky-400" /> Why Put the UKI Perimeter (<code className="font-mono">zeus</code>) in Front of Axonwall?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-sky-300 text-sm flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Zero LotL Surface on WAN
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              <code className="font-mono text-[var(--theme-text)]">zeus</code> runs exclusively in RAM with no{' '}
              <code className="font-mono">/bin/sh</code>, no package manager, no SSH daemon, and no loadable kernel modules. Even if you run all services on one physical machine, untrusted ISP packets never hit the host kernel L3 stack.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-emerald-300 text-sm flex items-center gap-2">
              <Lock className="w-4 h-4" /> Mutual-TLS Orchestration
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              The internal Axonwall host pushes signed <code className="font-mono">nftables</code> rulesets, static return routes, interface syncs, and signed <code className="font-mono">kexec</code> upgrades to <code className="font-mono">zeus</code> over an mTLS WebSocket on <code className="font-mono">:2966/ws/satellite</code>.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-amber-300 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Seamless Scale-Out Path
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              You keep the same <code className="font-mono">10.11.5.1</code> gateway VIP, <code className="font-mono">10.11.5.3</code> Edge ID (<code className="font-mono">zeus</code>), and YAML schemas as you grow from 1 home-lab box to a Midrange Vault+K3s cluster or a dual-master Data Center.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Charts & Table */}
      <section className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <ArrowRightLeft className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Tier Comparison &amp; Sizing Matrix
        </h2>
        <TierComparisonCharts />
      </section>

      {/* Three Illustrated Cards */}
      <section className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Server className="w-6 h-6 text-emerald-400" /> Choose Your Step-by-Step Deployment Guide
        </h2>

        <div className="grid grid-cols-1 gap-6">
          {/* Tier 1 */}
          <Link
            href="/docs/deployment-guides/homelab-all-in-one"
            className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 rounded-xl bg-[var(--theme-card)] border border-sky-500/30 hover:border-sky-400 transition group"
          >
            <div className="md:col-span-5 overflow-hidden rounded-lg border border-[var(--theme-border)]">
              <Image
                src={homelabImg}
                alt="Home-Lab All-in-One Axonwall isometric diagram showing virtualized Edge UKI and host services in one chassis"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-7 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-sky-300">
                  Tier 1 • 1 Physical Host
                </div>
                <h3 className="text-xl font-bold text-[var(--theme-text)] group-hover:text-sky-300 transition">
                  1. Home-Lab All-in-One (Virtualized UKI + Full Stack)
                </h3>
                <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Ideal for homelabs and compact edge boxes (<code className="font-mono">ichabod</code>). Runs the virtualized
                  Edge UKI (<code className="font-mono">zeus</code> at <code className="font-mono">10.11.5.3</code> / VIP{' '}
                  <code className="font-mono">10.11.5.1</code>) on QEMU/KVM alongside ZFS NAS, single-node K3s, OpenVPN/WireGuard,
                  Unbound, Kea, HAProxy, and Keepalived failover protection — all on one machine.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-sky-300">
                <span>Follow Step-by-Step Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* Tier 2 */}
          <Link
            href="/docs/deployment-guides/midrange-cluster"
            className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 rounded-xl bg-[var(--theme-card)] border border-emerald-500/30 hover:border-emerald-400 transition group"
          >
            <div className="md:col-span-5 overflow-hidden rounded-lg border border-[var(--theme-border)]">
              <Image
                src={midrangeImg}
                alt="Midrange Axonwall Cluster isometric diagram with control host, amber padlocked Vault, and three K3s storage nodes"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-7 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                  Tier 2 • 5+ Physical Hosts
                </div>
                <h3 className="text-xl font-bold text-[var(--theme-text)] group-hover:text-emerald-300 transition">
                  2. Midrange Cluster (Control + vUKI + Vault + K3s/Storage Fleet)
                </h3>
                <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Separates control from heavy workloads and ransomware-proof backups: 1 host for configuration + virtual UKI (
                  <code className="font-mono">ichabod</code> + <code className="font-mono">zeus</code>), 1 dedicated{' '}
                  <strong>Vault Edition</strong> host (<code className="font-mono">vault-01</code> at{' '}
                  <code className="font-mono">10.11.5.20:8333</code>) enforcing 30-day S3 Compliance Object Lock, and N{' '}
                  <strong>Barebones K3s + Storage</strong> nodes for compute and distributed storage.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-emerald-300">
                <span>Follow Step-by-Step Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* Tier 3 */}
          <Link
            href="/docs/deployment-guides/production-datacenter"
            className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 rounded-xl bg-[var(--theme-card)] border border-amber-500/30 hover:border-amber-400 transition group"
          >
            <div className="md:col-span-5 overflow-hidden rounded-lg border border-[var(--theme-border)]">
              <Image
                src={datacenterImg}
                alt="Production Data Center HA Axonwall isometric diagram with dual bare-metal UKIs, dual HA masters, isolated Vault, and compute storage fleet"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-7 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-amber-300">
                  Tier 3 • Production Data Center HA
                </div>
                <h3 className="text-xl font-bold text-[var(--theme-text)] group-hover:text-amber-300 transition">
                  3. Production Data Center (Dual Bare-Metal UKI HA + Dual Master HA + Vault + K3s)
                </h3>
                <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Zero-single-point-of-failure enterprise architecture: 2 bare-metal Edge UKIs (<code className="font-mono">zeus-01</code> &amp;{' '}
                  <code className="font-mono">zeus-02</code> on 10G/25G SFP+) in Active/Standby HA, 2 full Axonwall configuration
                  masters behind the perimeter running 6-plane HA sync, 1 VLAN-isolated WORM Vault (<code className="font-mono">10.11.30.20</code>),
                  and multi-rack K3s + NVMe-oF OpenEBS Mayastor &amp; ZFS storage clusters.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-amber-300">
                <span>Follow Step-by-Step Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      <Callout type="tip" title="Safety Guardrails Built Into Every Topology">
        Every Hosted Edge deployment uses <code className="font-mono">Commit-Confirm</code> gated by an automated synthetic LAN-client{' '}
        <code className="font-mono">ip netns</code> forwarding probe (<code className="font-mono">/v1/diagnostics/forwarding-probe</code>),{' '}
        scoped <code className="font-mono">nftables</code> flowtables that never break <code className="font-mono">br-lan</code>/<code className="font-mono">br-wan</code>{' '}
        L2 frames under K3s <code className="font-mono">br_netfilter</code>, and automatic Keepalived VIP protection checking{' '}
        <code className="font-mono">zeus</code> before ever claiming <code className="font-mono">10.11.5.1</code>.
      </Callout>
    </div>
  );
}
