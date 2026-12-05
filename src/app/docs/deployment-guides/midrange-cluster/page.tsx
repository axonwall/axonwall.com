import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Server,
  Shield,
  Database,
  Layers,
  Lock,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Terminal,
} from 'lucide-react';
import { Callout } from '../../components/Callout';
import { CodeBlock } from '../../components/CodeBlock';
import { MidrangeArchitectureSvg } from '../../components/DeploymentCharts';
import { RELEASE_TAG } from '@/lib/release';
import midrangeImg from '../assets/midrange-cluster.png';

export const metadata = {
  title: 'Midrange Multi-Host Cluster Setup Guide (Config + vUKI, Vault & K3s/Storage Fleet) | Axonwall Documentation',
  description:
    'Step-by-step setup guide for a midrange Axonwall deployment: one host for configuration and virtualized Edge UKI (zeus), one dedicated Vault host for S3 Compliance WORM backups, and many Barebones K3s + Storage hosts.',
};

export default function MidrangeClusterGuidePage() {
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
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Server className="w-3.5 h-3.5" /> Tier 2 Guide • Control + vUKI + Vault + K3s Fleet • {RELEASE_TAG}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Midrange Multi-Host Setup Guide
        </h1>
        <p className="text-base text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Designed for serious labs, studios, and growing teams that want fault isolation and ransomware-proof backups without dedicated dual-hardware HA pairs yet:
          <strong className="text-[var(--theme-text)]"> 1 control host + virtualized UKI (<code className="font-mono text-sky-300">zeus</code>)</strong>,{' '}
          <strong className="text-amber-300">1 dedicated Axonwall Vault Edition host</strong> enforcing Compliance Object Lock WORM, and{' '}
          <strong className="text-emerald-300">many Barebones K3s + Storage hosts</strong>.
        </p>
      </div>

      {/* Visuals */}
      <section className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)]">
          <Image
            src={midrangeImg}
            alt="Midrange Axonwall architecture showing primary config and virtual UKI server, orange-padlocked Vault host, and 3-node K3s storage fleet"
            className="w-full h-auto object-cover"
            priority
          />
        </div>
        <MidrangeArchitectureSvg />
      </section>

      {/* Node Inventory Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-emerald-400" /> Reference Node Inventory &amp; Edition Mapping
        </h2>
        <div tabIndex={0} role="region" aria-label="Midrange node inventory" className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--theme-card)] text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
              <tr>
                <th scope="col" className="p-3">Host</th>
                <th scope="col" className="p-3">Installer Edition / Image</th>
                <th scope="col" className="p-3">IP Address</th>
                <th scope="col" className="p-3">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr>
                <td className="p-3 font-mono font-semibold text-sky-300">zeus (vUKI VM 100)</td>
                <td className="p-3">Hosted Edge UKI (<code className="font-mono">sku-vm-virtio</code>)</td>
                <td className="p-3 font-mono">10.11.5.3 / VIP 10.11.5.1</td>
                <td className="p-3">WAN DHCP/IPv6 PD termination, NAT, L4 edge firewalling, DNAT to <code className="font-mono">ichabod</code></td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-emerald-300">ichabod (Host 1)</td>
                <td className="p-3">Axonwall Full Edition</td>
                <td className="p-3 font-mono">10.11.5.2/24</td>
                <td className="p-3">Web UI, mTLS Hub (<code className="font-mono">:2966</code>), OpenLDAP, DNS/DHCP, VPN, K3s Server (tainted)</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-amber-300">vault-01 (Host 2)</td>
                <td className="p-3">Axonwall Vault Edition</td>
                <td className="p-3 font-mono">10.11.5.20/24 (:8333)</td>
                <td className="p-3">SeaweedFS 4.48 S3 + Object Lock <code className="font-mono">COMPLIANCE 30d</code>; zero Web UI/K3s</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-emerald-300">k3s-store-01..0N</td>
                <td className="p-3">Barebones K3s + Storage Edition</td>
                <td className="p-3 font-mono">10.11.5.31 – 10.11.5.3N</td>
                <td className="p-3">OpenZFS storage pools, OpenEBS ZFS-LocalPV / Mayastor NVMe replicas, container workloads</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Step 1 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-6 h-6 text-sky-400" /> Step 1: Provision Host 1 (<code className="font-mono">ichabod</code> + Virtual UKI <code className="font-mono">zeus</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Follow Steps 1–6 of the{' '}
          <Link href="/docs/deployment-guides/homelab-all-in-one" className="text-sky-300 underline hover:text-sky-200">
            Home-Lab All-in-One Guide
          </Link>{' '}
          to bring up <code className="font-mono">zeus</code> (<code className="font-mono">10.11.5.3</code> / VIP <code className="font-mono">10.11.5.1</code>) in front of{' '}
          <code className="font-mono">ichabod</code> (<code className="font-mono">10.11.5.2</code>), with one key addition: enable{' '}
          <code className="font-mono">directory-ldap</code> and taint Host 1&apos;s K3s server so application workloads schedule strictly onto your dedicated compute/storage nodes:
        </p>
        <CodeBlock
          title="Host 1 (ichabod): Enable Identity, Initialize Tainted K3s Control Plane, Reserve IP Pool"
          language="bash"
          code={`# Enable identity + K3s control roles
sudo axonwallctl plugin enable core-virt high-availability directory-ldap core-k3s

# Pin DHCP static reservations & DNS overrides in /etc/axonwall/services.yaml for:
# - zeus.thalhalla.net       -> 10.11.5.3
# - vault-01.thalhalla.net   -> 10.11.5.20
# - k3s-store-01..03         -> 10.11.5.31..33

# Initialize K3s control plane tainted for infrastructure/control workloads only
sudo k3s kubectl taint nodes ichabod CriticalAddonsOnly=true:NoSchedule --overwrite

# Retrieve the cluster join token for Hosts 3..N
sudo cat /var/lib/rancher/k3s/server/node-token`}
        />
      </section>

      {/* Step 2 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Lock className="w-6 h-6 text-amber-400" /> Step 2: Deploy Dedicated Immutable Backup Vault (<code className="font-mono">vault-01</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Install Host 2 using the <strong className="text-amber-300">Axonwall Vault Edition ISO</strong> (see{' '}
          <Link href="/docs/zfs-nas-storage" className="text-amber-300 underline hover:text-amber-200">
            ZFS &amp; Vault Storage Docs
          </Link>). The Vault runs SeaweedFS 4.48 with only TCP <code className="font-mono">22</code> (SSH) and TCP <code className="font-mono">8333</code> (TLS S3 gateway) open, keeping management domains strictly separate from your K3s and workstation users.
        </p>
        <CodeBlock
          title="Host 2 (vault-01): Configure Dedicated ZFS Storage Device & Verify WORM Immutability"
          language="bash"
          code={`# 1. Assign dedicated backup drive (by-id preferred) in /etc/axonwall/vault.env
echo 'VAULT_DATA_DEVICE=/dev/disk/by-id/nvme-SAMSUNG_MZQL23T8HCLS-00A07_EXAMPLE' | sudo tee -a /etc/axonwall/vault.env

# 2. Provision SeaweedFS ZFS pool, 'backups' bucket (Object Lock COMPLIANCE 30d), and prove 403 DeleteObject
sudo axonwall-vault-provision --write-config
sudo axonwall-vault-provision --ensure
sudo axonwall-vault-status

# 3. Copy ONLY the appliance CA cert & write-only 'backup-writer' credentials (NEVER vault-admin)
scp root@10.11.5.20:/etc/axonwall/certs/ca.crt /etc/axonwall/certs/vault-ca.crt
sudo grep -A4 'backup-writer' /etc/axonwall/vault-s3-credentials.json`}
        />
        <Callout type="warning" title="Separate Root Admin Domain & Chrony NTP Lock">
          Never reuse SSH keys or OpenLDAP SSO accounts from your compute fleet on <code className="font-mono">vault-01</code>. Object Lock expiration relies on wall-clock integrity, so point <code className="font-mono">vault-01</code> Chrony NTP to <code className="font-mono">ichabod</code> (<code className="font-mono">10.11.5.2</code>).
        </Callout>
      </section>

      {/* Step 3 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Database className="w-6 h-6 text-emerald-400" /> Step 3: Join Multiple <code className="font-mono">Barebones K3s + Storage</code> Hosts (<code className="font-mono">3..N</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Install Hosts <code className="font-mono">3..N</code> using the{' '}
          <Link href="/docs/installer-raid-zfs#k3s-storage-edition" className="text-emerald-300 underline hover:text-emerald-200">
            Barebones K3s + Storage Edition ISO
          </Link>
          . These nodes omit perimeter firewall daemons and boot straight into OpenZFS + containerd/K3s + OpenEBS CSI (Mayastor NVMe-oF &amp; ZFS-LocalPV), joining <code className="font-mono">ichabod</code> over WireGuard Flannel:
        </p>
        <CodeBlock
          title="On Each Storage/K3s Node (k3s-store-01..0N): Join Cluster & Expose ZFS/Mayastor Pools"
          language="bash"
          code={`# 1. Point k3s-agent (or secondary server for 3+ node etcd quorum) at ichabod (10.11.5.2)
sudo tee /etc/rancher/k3s/config.yaml >/dev/null <<'EOF'
server: https://10.11.5.2:6443
token: "<NODE_TOKEN_FROM_ICHABOD>"
node-label:
  - "axonwall.io/role=k3s-storage"
  - "openebs.io/engine=mayastor"
EOF
sudo systemctl enable --now k3s-agent

# 2. Verify all storage nodes appear Ready with HugePages enabled for Mayastor NVMe-oF
sudo k3s kubectl get nodes -o wide`}
        />
      </section>

      {/* Step 4 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Terminal className="w-6 h-6 text-sky-400" /> Step 4: Stream Config, K3s Etcd &amp; ZFS Snapshots to <code className="font-mono">vault-01</code>
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Connect Kopia/Restic backup jobs on <code className="font-mono">ichabod</code> and your K3s storage nodes to{' '}
          <code className="font-mono">https://10.11.5.20:8333</code> using <code className="font-mono">backup-writer</code> and pinned CA{' '}
          <code className="font-mono">/etc/axonwall/certs/vault-ca.crt</code>, then run a non-destructive restore drill:
        </p>
        <CodeBlock
          title="Connect Client-Encrypted Kopia Repository & Test Restore Drill"
          language="bash"
          code={`# Point Kopia on ichabod / storage hosts at vault-01 using write-only backup-writer S3 keys
SSL_CERT_FILE=/etc/axonwall/certs/vault-ca.crt \\
kopia repository create s3 \\
  --bucket=backups \\
  --endpoint=10.11.5.20:8333 \\
  --access-key="<BACKUP_WRITER_ACCESS_KEY>" \\
  --secret-access-key="<BACKUP_WRITER_SECRET_KEY>" \\
  --prefix="midrange-cluster/"

# Snapshot GitOps configs, OpenLDAP LDIF, K3s etcd, and ZFS datasets
kopia snapshot create /etc/axonwall /var/lib/axonwall /var/lib/rancher/k3s/server/db/snapshots

# Prove Immutability: attempting early deletion MUST fail cleanly; test restore to /tmp/restore-drill
kopia restore latest:/etc/axonwall /tmp/restore-drill && ls -la /tmp/restore-drill`}
        />

        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-[var(--theme-text)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-amber-300">Need zero-single-point-of-failure HA?</strong> Upgrade both the UKI perimeter (<code className="font-mono">zeus-01/02</code>) and the control plane (<code className="font-mono">axonwall-master-01/02</code>) in the Production Data Center guide.
            </span>
          </div>
          <Link
            href="/docs/deployment-guides/production-datacenter"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 font-semibold whitespace-nowrap hover:bg-amber-500/30 transition"
          >
            Production Data Center Guide <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
