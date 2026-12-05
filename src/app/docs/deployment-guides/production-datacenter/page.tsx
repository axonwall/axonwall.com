import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Shield,
  Server,
  ArrowRightLeft,
  Lock,
  Layers,
  CheckCircle2,
  ArrowLeft,
  Activity,
} from 'lucide-react';
import { Callout } from '../../components/Callout';
import { CodeBlock } from '../../components/CodeBlock';
import { DatacenterHaArchitectureSvg } from '../../components/DeploymentCharts';
import { RELEASE_TAG } from '@/lib/release';
import datacenterImg from '../assets/production-datacenter.png';

export const metadata = {
  title: 'Production Data Center HA Setup Guide (Dual Bare-Metal UKI + Dual Master HA + Vault + K3s) | Axonwall Documentation',
  description:
    'Enterprise production data center guide for Axonwall: two bare-metal UKI perimeter firewalls (zeus-01/02) in HA, two full Axonwall configuration masters in 6-plane HA behind the firewall, one VLAN-isolated Vault host, and many K3s/storage hosts.',
};

export default function ProductionDatacenterGuidePage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)] pb-8">
        <Link
          href="/docs/deployment-guides"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-hover)] transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Deployment Topologies
        </Link>
        <div className="block">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <ArrowRightLeft className="w-3.5 h-3.5" /> Tier 3 Guide • Production Data Center HA • {RELEASE_TAG}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Production Data Center High-Availability Setup Guide
        </h1>
        <p className="text-base text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Zero-single-point-of-failure architecture engineered for colocation cages and multi-rack private clouds:
          <strong className="text-sky-300"> 2 bare-metal Edge UKIs (<code className="font-mono">zeus-01</code> &amp; <code className="font-mono">zeus-02</code>)</strong> in Active/Standby HA at the WAN edge,{' '}
          <strong className="text-emerald-300">2 full Axonwall hosts</strong> sitting behind the firewall as 6-plane HA configuration masters,{' '}
          <strong className="text-amber-300">1 VLAN-isolated Immutable Vault</strong>, and{' '}
          <strong className="text-[var(--theme-text)]">N K3s + NVMe-oF OpenEBS Mayastor &amp; ZFS storage nodes</strong>.
        </p>
      </div>

      {/* Visuals */}
      <section className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)]">
          <Image
            src={datacenterImg}
            alt="Production Data Center Axonwall isometric diagram depicting dual bare-metal UKIs, dual HA masters behind firewall, isolated Vault with amber padlock, and 4-node K3s storage rack"
            className="w-full h-auto object-cover"
            priority
          />
        </div>
        <DatacenterHaArchitectureSvg />
      </section>

      {/* VLAN & Addressing Plan */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-amber-400" /> VLAN, Subnet &amp; Hardware Architecture Matrix
        </h2>
        <div tabIndex={0} role="region" aria-label="Production data center VLAN and IP plan" className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--theme-card)] text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
              <tr>
                <th scope="col" className="p-3">Zone / Segment</th>
                <th scope="col" className="p-3">VLAN / Link</th>
                <th scope="col" className="p-3">Subnet / VIPs</th>
                <th scope="col" className="p-3">Hosts &amp; SKU</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr>
                <td className="p-3 font-semibold text-sky-300">WAN Transit</td>
                <td className="p-3 font-mono">VLAN 4000</td>
                <td className="p-3 font-mono">ISP /30 or BGP /24 + Shared WAN MAC</td>
                <td className="p-3"><strong>Only</strong> <code className="font-mono">zeus-01</code> &amp; <code className="font-mono">zeus-02</code> (<code className="font-mono">sku-x86-enterprise-10g-25g</code>)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-sky-300">Edge UKI HA Sync</td>
                <td className="p-3 font-mono">VLAN 4001</td>
                <td className="p-3 font-mono">10.254.0.0/30</td>
                <td className="p-3">Dedicated heartbeat + standby WAN port fencing between <code className="font-mono">zeus-01/02</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-300">Core Control &amp; LAN</td>
                <td className="p-3 font-mono">VLAN 10</td>
                <td className="p-3 font-mono">10.11.5.0/24 • GW VIP <code className="font-mono">10.11.5.1</code> • Hub VIP <code className="font-mono">10.11.5.2</code></td>
                <td className="p-3"><code className="font-mono">zeus-01</code> (<code className="font-mono">.3</code>), <code className="font-mono">zeus-02</code> (<code className="font-mono">.4</code>), <code className="font-mono">master-01</code> (<code className="font-mono">.11</code>), <code className="font-mono">master-02</code> (<code className="font-mono">.12</code>)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-300">Master P2P HA Sync</td>
                <td className="p-3 font-mono">Direct DAC/Fiber (<code className="font-mono">eth3</code>)</td>
                <td className="p-3 font-mono">10.0.99.1/30 &lt;-&gt; 10.0.99.2/30</td>
                <td className="p-3">Keepalived VRRP, <code className="font-mono">conntrackd</code> 3780, mTLS 9876, LDAPS, ZFS Send</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-sky-300">K3s &amp; NVMe-oF Fabric</td>
                <td className="p-3 font-mono">VLAN 20</td>
                <td className="p-3 font-mono">10.11.20.0/24</td>
                <td className="p-3"><code className="font-mono">k3s-cp-01..03</code> (<code className="font-mono">.11–.13</code>) + <code className="font-mono">k3s-store-01..0M</code> (<code className="font-mono">.31+</code>)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-300">Isolated WORM Vault</td>
                <td className="p-3 font-mono">VLAN 30</td>
                <td className="p-3 font-mono">10.11.30.0/24 (<code className="font-mono">10.11.30.20:8333</code>)</td>
                <td className="p-3"><code className="font-mono">vault-01</code> (TCP 8333 PutOnly from backup clients; SSH restricted)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Step 1 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 1: Wire &amp; Segregate Switching Trunks
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--theme-text-muted)]">
          <li><strong className="text-[var(--theme-text)]">Never trunk <code className="font-mono">VLAN 4000</code> (WAN) to Configuration Masters:</strong> only the two 1U bare-metal Edge UKIs (<code className="font-mono">zeus-01</code>, <code className="font-mono">zeus-02</code>) terminate untrusted ISP/BGP frames.</li>
          <li>Run a direct 10GbE SFP+ DAC or fiber patch between <code className="font-mono">axonwall-master-01</code> and <code className="font-mono">axonwall-master-02</code> (<code className="font-mono">eth3</code>) for low-jitter VRRP, <code className="font-mono">conntrackd</code>, SQLite WAL streaming, and <code className="font-mono">zfs send</code>.</li>
          <li>Configure redundant LACP (<code className="font-mono">802.3ad</code>) trunks from both switches to the K3s + NVMe-oF storage nodes on <code className="font-mono">VLAN 20</code> and dedicate <code className="font-mono">VLAN 30</code> exclusively to <code className="font-mono">vault-01</code>.</li>
        </ul>
      </section>

      {/* Step 2 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Server className="w-6 h-6 text-emerald-400" /> Step 2: Deploy Dual Configuration Masters Behind the Firewall (HA)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Install <code className="font-mono">axonwall-master-01</code> (<code className="font-mono">10.11.5.11</code>) and <code className="font-mono">axonwall-master-02</code> (<code className="font-mono">10.11.5.12</code>) using the Full Edition ISO, enable{' '}
          <code className="font-mono">high-availability</code> and <code className="font-mono">directory-ldap</code>, and configure them in Active/Passive HA sharing the floating Hub VIP <code className="font-mono">10.11.5.2/24</code> (so both <code className="font-mono">zeus-01</code> and <code className="font-mono">zeus-02</code> always connect to <code className="font-mono">wss://10.11.5.2:2966/ws/satellite</code> regardless of which Master is active):
        </p>
        <CodeBlock
          title="/etc/axonwall/ha.yaml on axonwall-master-01 (MASTER) & axonwall-master-02 (BACKUP)"
          language="yaml"
          code={`# Enable HA + LDAP modules on BOTH Masters first:
# sudo axonwallctl plugin enable high-availability directory-ldap core-nas core-k3s etckeeper-audit

# /etc/axonwall/ha.yaml on axonwall-master-01 (Primary; Master-02 uses role: backup, peerAddress: 10.0.99.1)
ha:
  enabled: true
  nodeRole: master
  role: master
  syncInterface: eth3
  peerAddress: 10.0.99.2
  peerIp: 10.0.99.2
  peerPort: 2966
  syncPassword: "<STRONG_SHARED_HA_SECRET>"
  vrrpInstances:
    - name: VI_CONTROL_HUB
      vrid: 52
      interface: vlan10
      priority: 150
      nopreempt: false
      virtualIps:
        - 10.11.5.2/24          # Floating Hub VIP (:2966 mTLS Fleet, :443 UI, :53 DNS, :636 LDAPS)
  conntrackSync:
    enabled: true
    interface: eth3
    protocol: unicast
    port: 3780
    mode: FTFW
  sqliteSync:
    enabled: true
    mode: direct_stream
    databases:
      - /var/lib/axonwall/headscale/db.sqlite
    syncIntervalSeconds: 5
    listenPort: 9876
    transport: mtls
    requireSignedPayloads: true
  syncSections:
    interfaces: false
    firewall: true
    dhcp: true
    dns: true
    aliases: true
    vpn: true
    sqlite: true`}
        />
        <Callout type="tip" title="Share One Hub mTLS CA Across Both Masters">
          Axonwall&apos;s HA Engine (<code className="font-mono">/api/v1/sync/pki-enroll</code> over TCP <code className="font-mono">9876</code>) plus state/ZFS sync ensures both Masters validate <code className="font-mono">zeus-01</code> and <code className="font-mono">zeus-02</code> client certificates against the exact same Hub CA after a Master failover.
        </Callout>
      </section>

      {/* Step 3 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-6 h-6 text-sky-400" /> Step 3: Flash &amp; Enroll Dual Bare-Metal Edge UKIs (<code className="font-mono">zeus-01</code> &amp; <code className="font-mono">zeus-02</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Both perimeter firewalls boot signed <code className="font-mono text-sky-300">axonwall-edge-sku-x86-enterprise-10g-25g.efi</code> images into RAM (no writable disk OS), sharing one virtual WAN MAC (<code className="font-mono">sharedWanMac</code>) and one LAN Gateway VIP (<code className="font-mono">10.11.5.1/24</code>). <code className="font-mono">zeus-02</code> keeps its WAN NIC hardware-fenced (<code className="font-mono">standby</code>) until <code className="font-mono">zeus-01</code> misses 3 heartbeats on <code className="font-mono">VLAN 4001</code>:
        </p>
        <CodeBlock
          title="Build Signed Enterprise 10G/25G UKI & Provision Active/Standby Bare-Metal Satellites"
          language="bash"
          code={`# 1. Build signed enterprise 10G/25G UEFI UKI for PXE / USB / ESP direct boot
./packaging/edge-uki/build-edge-uki.sh \\
  --sku sku-x86-enterprise-10g-25g \\
  --mode full-uki \\
  --kexec-sign-cert /etc/axonwall/certs/uki-sign.pem \\
  --kexec-sign-key /etc/axonwall/certs/uki-sign.key

# 2. Kernel cmdline on zeus-01 (Active) & zeus-02 (Standby) pointing to Floating Hub VIP 10.11.5.2:2966
# zeus-01 (10.11.5.3 mgmt, VIP 10.11.5.1, Active):
#   axonwall.hub=wss://10.11.5.2:2966/ws/satellite axonwall.id=zeus-01 \\
#   axonwall.token=<ZTP_TOKEN> axonwall.sku=sku-x86-enterprise-10g-25g \\
#   axonwall.ha_role=active axonwall.wan=eth0.4000:dhcp \\
#   axonwall.lan=eth1.10:10.11.5.3/24:10.11.5.1/24 axonwall.sync=eth2.4001:10.254.0.1/30

# zeus-02 (10.11.5.4 mgmt, Standby WAN-fenced):
#   axonwall.hub=wss://10.11.5.2:2966/ws/satellite axonwall.id=zeus-02 \\
#   axonwall.token=<ZTP_TOKEN> axonwall.sku=sku-x86-enterprise-10g-25g \\
#   axonwall.ha_role=standby axonwall.wan=eth0.4000:dhcp \\
#   axonwall.lan=eth1.10:10.11.5.4/24 axonwall.sync=eth2.4001:10.254.0.2/30`}
        />
      </section>

      {/* Step 4 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Lock className="w-6 h-6 text-amber-400" /> Step 4: Deploy Isolated Vault Appliance (<code className="font-mono">VLAN 30</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Place <code className="font-mono">vault-01</code> (<code className="font-mono">10.11.30.20/24</code>) in <code className="font-mono">VLAN 30</code>. Configure firewall rules on your Configuration Masters / edge routers so <code className="font-mono">VLAN 30</code> denies all inbound ports except <code className="font-mono">TCP 8333</code> (SeaweedFS S3 TLS) from designated backup sources and <code className="font-mono">TCP 22</code> exclusively from your bastion/OOB management network.
        </p>
        <CodeBlock
          title="Vault Firewall Policy in /etc/axonwall/firewall.yaml & Immutability Check"
          language="yaml"
          code={`# Allow backup writers on Control + K3s subnets to push WORM snapshots on TCP 8333 only
- name: allow-backups-to-vault-s3
  action: accept
  direction: forward
  protocol: tcp
  source: "10.11.5.0/24,10.11.20.0/24"
  destination: "10.11.30.20/32"
  dstPort: "8333"
- name: deny-all-other-vault-ingress
  action: drop
  direction: forward
  destination: "10.11.30.20/32"`}
        />
      </section>

      {/* Step 5 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 5: Deploy Multi-Rack K3s + NVMe-oF Storage Fleet (<code className="font-mono">VLAN 20</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Provision at least 3 HA K3s control-plane/etcd nodes (<code className="font-mono">k3s-cp-01..03</code>, <code className="font-mono">10.11.20.11–13</code>) and your NVMe-oF / OpenZFS storage workers (<code className="font-mono">k3s-store-01..0M</code>, <code className="font-mono">10.11.20.31+</code>) with the <strong>Barebones K3s + Storage Edition</strong> ISO. Enable OpenEBS Mayastor 3-replica StorageClasses (<code className="font-mono">axonwall-replicated-ha</code>), Cilium eBPF CNI, and Vigilant Octo Waffle (VOW) GitOps.
        </p>
        <CodeBlock
          title="Verify 3-Node Etcd Quorum, Mayastor NVMe-oF StorageClass & Encrypted Vault Offload"
          language="bash"
          code={`sudo k3s kubectl get nodes -l node-role.kubernetes.io/control-plane=true
sudo k3s kubectl get storageclass axonwall-replicated-ha axonwall-zfs-local
sudo k3s kubectl get csidrivers

# Configure K3s Etcd S3 snapshots directly to isolated Vault over TLS (CA pinned)
# --etcd-s3 --etcd-s3-endpoint=10.11.30.20:8333 --etcd-s3-bucket=backups --etcd-s3-folder=dc-k3s-etcd`}
        />
      </section>

      {/* Step 6 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Activity className="w-6 h-6 text-emerald-400" /> Step 6: Production Chaos &amp; Failover Sign-Off Checklist
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {[
            {
              title: '1. Active Edge UKI Pull-Plug Drill',
              body: 'Power-off zeus-01 (10.11.5.3). Verify zeus-02 (10.11.5.4) adopts sharedWanMac + 10.11.5.1/24 in under 1 second with zero dropped TCP streams.',
            },
            {
              title: '2. Configuration Master Failover Drill',
              body: 'Stop axonwall-master-01. Confirm Keepalived moves Hub VIP 10.11.5.2/24 to master-02, OpenLDAP & Kea continue serving, and zeus-01/02 reconnect to wss://10.11.5.2:2966.',
            },
            {
              title: '3. Vault Compliance WORM Drill',
              body: 'Attempt DeleteObjectVersion using backup-writer and vault-admin tokens. Confirm HTTP 403 Denied while restore to a staging directory succeeds.',
            },
            {
              title: '4. K3s Node Drain & Mayastor Failover',
              body: 'kubectl drain k3s-store-01 --ignore-daemonsets --delete-emptydir-data and confirm stateful StatefulSet pods reattach NVMe-oF Mayastor volumes cleanly.',
            },
          ].map((item) => (
            <div key={item.title} className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
              <div className="font-bold text-[var(--theme-accent-hover)] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {item.title}
              </div>
              <p className="text-[var(--theme-text-muted)] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
