import React from 'react';
import { Cpu, Database, Terminal, ShieldCheck } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: 'Kubernetes (K3s), Cilium eBPF CNI, Etcd Snapshots & OpenEBS | Axonwall Documentation',
  description:
    `Complete guide to running K3s Kubernetes and OpenEBS distributed storage on Axonwall ${RELEASE_TAG}: Cilium eBPF CNI (kube-proxy replacement + Hubble), Browser K9s Live Explorer, Node Roles & Taints Modal, embedded etcd snapshots & S3 backup/restore, automated HA peer join, WireGuard flannel mesh, axonwall-kubeconfig VIP sync, ZFS-LocalPV, and Mayastor NVMe-oF replication.`,
};

export default function K3sKubernetesDocPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Container Orchestration &amp; Cloud-Native Storage • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Kubernetes (K3s) &amp; OpenEBS Distributed Storage
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Axonwall provides modern, lightweight K3s alongside enterprise-grade NAS storage configured via{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/k3s.yaml</code>. Both <code className="text-[var(--theme-text)] font-mono">kubectl</code>, interactive TUI{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">k9s</code> (v0.51.0, alias <code className="text-[var(--theme-text)] font-mono">k9</code>, bundled inside <code className="text-[var(--theme-accent-hover)] font-mono">core-k3s</code> alongside <code className="text-[var(--theme-text)] font-mono">k3s</code>), and <code className="text-[var(--theme-text)] font-mono">helm</code> v3 are bundled out-of-the-box, paired with our full <strong>Browser K9s Live Explorer</strong> (<code className="text-[var(--theme-accent-hover)] font-mono">/k3s/explorer</code>). Run containerized workloads
          directly on your appliance with encrypted WireGuard flannel networking, automated 2-node embedded-etcd HA cluster join, and
          OpenEBS replicated persistent volumes.
        </p>
      </div>

      {/* Overview */}
      <section className="space-y-6">
        <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-[var(--theme-text)] leading-relaxed">
          <strong className="text-cyan-300">Barebones K3s + Storage Edition (<code className="font-mono">k3s-storage</code>):</strong>{' '}
          Deploying a dedicated headless K3s + OpenZFS/OpenEBS node without firewall/NAS bloat? Select the{' '}
          <strong className="text-[var(--theme-text)]">k3s-storage</strong> edition directly from the unified ISO bootloader or installer TUI (see{' '}
          <a href="/docs/installer-raid-zfs#k3s-storage-edition" className="text-cyan-400 underline">Barebones K3s + Storage Guide</a>) and pair it with our{' '}
          <a href="/docs/custom-kernel" className="text-indigo-300 underline">Hardened Linux 6.12 LTS Kernel &amp; Custom Kernel Studio</a>.
        </div>

        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Cpu className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Embedded K3s Architecture
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          K3s is packaged as a single binary with zero external dependencies, embedded SQLite/etcd consensus, and
          native Containerd. Axonwall manages K3s through the privileged Go daemon (
          <code className="text-[var(--theme-accent-hover)] font-mono">axonwalld</code>), which generates declarative control plane
          manifests and reconciles cluster state.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div id="wireguard" className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <h3 className="font-bold text-[var(--theme-text)] text-base">WireGuard Native Flannel</h3>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Pod-to-pod cross-node traffic is automatically encrypted using Linux kernel WireGuard (
              <code className="text-[var(--theme-text)]">flannelBackend: &quot;wireguard-native&quot;</code>), requiring zero
              overlay CPU overhead.
            </p>
          </div>

          <div id="ha-join" className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <h3 className="font-bold text-[var(--theme-text)] text-base">Automatic 2-Node HA Join</h3>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              When <code className="text-[var(--theme-accent-hover)] font-mono">autoJoinHaPeer: true</code> is enabled, the secondary HA
              node connects to the primary node over mTLS, fetches the cluster join token via{' '}
              <code className="text-[var(--theme-text)]">/api/v1/sync/k3s-token</code> into{' '}
              <code className="text-[var(--theme-text)]">/var/lib/axonwall/k3s-join.token</code>, and joins the cluster
              automatically.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <h3 className="font-bold text-[var(--theme-text)] text-base">VIP Ingress Integration</h3>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              K3s workloads bind directly to Axonwall VRRP Virtual IPs, ensuring that if a physical node experiences
              hardware failure, traffic routes to the surviving node in under one second.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Declarative K3s, Cilium eBPF CNI, Etcd S3 Snapshots & OpenEBS (/etc/axonwall/k3s.yaml)"
          language="yaml"
          code={`k3s:
  enabled: true
  clusterCidr: 10.42.0.0/16
  serviceCidr: 10.43.0.0/16
  nodeIpInterface: lan
  cniPlugin: cilium-ebpf          # 'flannel' (WireGuard) or 'cilium-ebpf' (kube-proxy replacement)
  ciliumHubbleEnabled: true       # L7 eBPF pod flow observability when cniPlugin=cilium-ebpf
  flannelBackend: wireguard-native
  disableTraefik: false
  autoJoinHaPeer: true
  enableUserNamespaces: true
  etcdSnapshotScheduleCron: "0 */6 * * *"
  etcdSnapshotRetention: 10
  etcdS3Backup:
    enabled: true
    endpoint: s3.axonwall.lan:8333
    bucket: axonwall-k3s-etcd
  bpfTokenProfiles:
    - name: k3s-net-safe
      preset: networking-safe
  openEbs:
    enabled: true
    zfsLocalPvEnabled: true
    zfsLocalPvPool: tank
    replicatedStorageEnabled: true
    defaultReplicaCount: 2
    replicatedBackingPool: tank/openebs-replicated`}
        />
      </section>

      {/* Cilium eBPF CNI & Embedded Etcd Disaster Recovery */}
      <section id="cilium-etcd" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Cilium eBPF CNI Mode &amp; Embedded Etcd Snapshots
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Choose between lightweight <code className="text-[var(--theme-text)] font-mono">flannel</code> (WireGuard-native) for
          minimalist edge appliances or full <code className="text-[var(--theme-accent-hover)] font-mono">cniPlugin: &quot;cilium-ebpf&quot;</code>{' '}
          for high-density clusters, paired with automated embedded-etcd disaster recovery:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-accent)]/30 space-y-2.5">
            <h3 className="font-bold text-[var(--theme-accent-hover)] text-base">Kube-Proxy-Less Cilium eBPF + Hubble</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              When <code className="text-[var(--theme-text)] font-mono">cniPlugin: &quot;cilium-ebpf&quot;</code> is selected,{' '}
              <code className="text-[var(--theme-text)] font-mono">axonwalld</code> automatically compiles K3s with{' '}
              <code className="text-[var(--theme-text)] font-mono">flannel-backend: none</code>,{' '}
              <code className="text-[var(--theme-text)] font-mono">disable-network-policy: true</code>, and{' '}
              <code className="text-[var(--theme-text)] font-mono">disable-kube-proxy: true</code>, deploying Cilium HelmChartConfig
              with socket-level eBPF Service load-balancing (<code className="font-mono">kubeProxyReplacement: true</code>),
              WireGuard encryption, and Hubble L7 observability.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-sky-500/30 space-y-2.5">
            <h3 className="font-bold text-sky-300 text-base">On-Demand &amp; S3 Embedded Etcd Snapshots</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Trigger point-in-time control-plane snapshots (<code className="text-[var(--theme-text)] font-mono">axonwallctl k3s etcd-save [name]</code>),
              enumerate local &amp; S3-replicated snapshots (<code className="text-[var(--theme-text)] font-mono">axonwallctl k3s etcd-snapshots</code>),
              and execute guarded cluster restores (<code className="text-[var(--theme-text)] font-mono">axonwallctl k3s etcd-restore &lt;name&gt;</code>)
              from the Web Console (<code className="font-mono">/k3s/cluster</code>), CLI, or{' '}
              <code className="text-purple-300 font-mono">mcp_manage_k3s_cluster</code>.
            </p>
          </div>
        </div>
      </section>

      {/* OpenEBS Storage */}
      <section className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Database className="w-6 h-6 text-[var(--theme-accent-hover)]" /> OpenEBS CSI StorageClasses
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Axonwall provisions two production-grade OpenEBS StorageClasses out of the box:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div id="zfs-localpv" className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-[var(--theme-text)]">axonwall-zfs-local</span>
              <span className="px-2 py-0.5 rounded bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] text-xs font-mono">Local PV</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Provisions dynamic volumes directly on your host ZFS pool (<code className="text-[var(--theme-text)]">zfs.csi.openebs.io</code>).
              Delivers bare-metal NVMe throughput with native ZFS compression, snapshots, and quota enforcement.
            </p>
          </div>

          <div id="mayastor" className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-accent)]/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-[var(--theme-text)]">axonwall-replicated-ha</span>
              <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 text-xs font-mono">Default CSI</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Synchronous 2-node block replication over NVMe-oF (<code className="text-[var(--theme-text)]">io.openebs.csi-mayastor</code>).
              Every write is mirrored across both HA Axonwall appliances in real time. If node 1 drops, stateful
              workloads restart on node 2 instantly with zero data loss.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Sample PersistentVolumeClaim (PVC)"
          language="yaml"
          code={`apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: database-pvc
  namespace: default
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: axonwall-replicated-ha
  resources:
    requests:
      storage: 100Gi`}
        />
      </section>

      {/* Kubeconfig Access, Non-Root Sync & HA VIP */}
      <section id="kubeconfig" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Terminal className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Kubeconfig Permissions, HA VIP Sync &amp; Remote Workstation Merge
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          By default, upstream K3s writes <code className="text-[var(--theme-text)] font-mono">/etc/rancher/k3s/k3s.yaml</code> with <code className="text-[var(--theme-text)] font-mono">0600 root:root</code> permissions, blocking non-root administrators and the Web Console API. When <code className="text-[var(--theme-accent-hover)] font-mono">axonwalld</code> provisions K3s, it enforces group-readable kubeconfig access (<code className="text-[var(--theme-accent-hover)] font-mono">write-kubeconfig-mode: &quot;0640&quot;</code>, <code className="text-[var(--theme-accent-hover)] font-mono">write-kubeconfig-group: &quot;axonwall-api&quot;</code>) and ships first-class kubeconfig sync utilities:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <h3 className="font-bold text-[var(--theme-accent-hover)] text-sm">1. Local Admin Sync</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Run <code className="text-[var(--theme-text)] font-mono">axonwall-kubeconfig</code> (or <code className="text-[var(--theme-text)] font-mono">axonwallctl kubeconfig</code>) as your SSH admin user to copy and chmod <code className="text-[var(--theme-text)] font-mono">~/.kube/config</code> (<code className="text-[var(--theme-text)] font-mono">0600</code>) for immediate <code className="text-[var(--theme-text)] font-mono">kubectl</code> and <code className="text-[var(--theme-text)] font-mono">helm</code> v3 usage without <code className="text-[var(--theme-text)] font-mono">sudo</code>.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <h3 className="font-bold text-sky-400 text-sm">2. HA Floating VIP Endpoint (--vip)</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Pass <code className="text-[var(--theme-text)] font-mono">--vip</code> to automatically rewrite <code className="text-[var(--theme-text)] font-mono">server: https://127.0.0.1:6443</code> to your active Keepalived VRRP Virtual IP (which K3s automatically includes in its API server <code className="text-[var(--theme-text)] font-mono">tls-san</code> list), keeping <code className="text-[var(--theme-text)] font-mono">kubectl</code> online across Master/Backup failover.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <h3 className="font-bold text-purple-400 text-sm">3. Remote Laptop SSH Merge</h3>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              From a developer workstation, run <code className="text-[var(--theme-text)] font-mono">./scripts/update-kubeconfig.sh</code> over SSH to fetch the cluster certificate and non-destructively merge the <code className="text-[var(--theme-text)] font-mono">axonwall</code> context into your local multi-cluster <code className="text-[var(--theme-text)] font-mono">~/.kube/config</code>.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Local, HA VIP & Remote Workstation Kubeconfig Sync"
          language="bash"
          code={`# On the Axonwall appliance: launch k9s directly over SSH (KUBECONFIG auto-detected) or sync ~/.kube/config
axonwall-kubeconfig
kubectl get nodes -o wide
k9s -A

# On a 2-Host HA cluster: bind kubeconfig server URL to the floating VRRP VIP
axonwall-kubeconfig --vip
# Equivalent axonwallctl subcommand (prints or writes VIP-rewritten kubeconfig):
axonwallctl kubeconfig --vip

# From your remote Linux/macOS workstation: fetch & merge over SSH
./scripts/update-kubeconfig.sh user@10.80.0.202 --vip
kubectl --context axonwall get pods -A
k9s --context axonwall`}
        />

        <div id="browser-k9s" className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-accent)]/30 space-y-2.5">
            <h3 className="font-bold text-[var(--theme-accent-hover)] text-base">Browser K9s Live Explorer, Pulse &amp; Topology Map</h3>
            <p className="text-[var(--theme-text)] leading-relaxed">
              Open <a href="/k3s/explorer" className="text-[var(--theme-accent-hover)] underline font-mono">/k3s/explorer</a> in the Web Console to access full browser-native K9s functionality: keyboard-driven navigation (<code className="font-mono text-[var(--theme-text)]">:po</code>, <code className="font-mono text-[var(--theme-text)]">:svc</code>, <code className="font-mono text-[var(--theme-text)]">:ing</code>, <code className="font-mono text-[var(--theme-text)]">:pulse</code>, <code className="font-mono text-[var(--theme-text)]">:topo</code>, <code className="font-mono text-[var(--theme-text)]">/</code> filter, <code className="font-mono text-[var(--theme-text)]">0..9</code> namespaces), <code className="font-mono text-[var(--theme-accent-hover)]">K3sCapacityRings</code> radial gauges, rolling live telemetry trends, Top Pod Resource Consumers scatter plots, clickable Event Reasons histograms, barycenter-ordered 5-column <code className="font-mono text-cyan-300">Ingress → Service → Workload → Pod → Node / PVC</code> Traffic Flow &amp; Node Bin-Packing heatmaps, plus HA Etcd Quorum, OpenEBS <code className="font-mono text-amber-300">PVC → Pod → Node</code> attachment graphs, Workloads Ingress traffic chains, and live SSE log streaming / interactive container <code className="font-mono text-[var(--theme-text)]">exec</code>.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-sky-500/30 space-y-2.5">
            <h3 className="font-bold text-sky-300 text-base">Node Roles &amp; Taints Modal (<code className="font-mono">/k3s/cluster</code>)</h3>
            <p className="text-[var(--theme-text)] leading-relaxed">
              Manage cluster scheduling boundaries directly from <a href="/k3s/cluster" className="text-sky-400 underline font-mono">/k3s/cluster</a> via <code className="font-mono text-[var(--theme-text)]">POST /v1/k3s/nodes/scheduling</code>. Apply one-click <strong>Edge Node</strong> taint/role presets, customize node labels and <code className="font-mono text-[var(--theme-text)]">NoSchedule</code>/<code className="font-mono text-[var(--theme-text)]">NoExecute</code> taints, and merge-patch node specs without manual <code className="font-mono text-[var(--theme-text)]">kubectl taint</code> invocations so edge gateways host only essential network pods.
            </p>
          </div>
        </div>
      </section>

      {/* Linux 6.9+ User Namespaces & Unprivileged Pod BPF_TOKEN Delegation */}
      <section id="userns-bpf-tokens" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Cpu className="w-6 h-6 text-sky-400" /> Linux 6.9+ User Namespaces (`hostUsers: false`) &amp; `BPF_TOKEN` Pods
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Setting <code className="text-[var(--theme-accent-hover)] font-mono">enableUserNamespaces: true</code> in{' '}
          <code className="text-[var(--theme-text)] font-mono">/etc/axonwall/k3s.yaml</code> compiles{' '}
          <code className="text-[var(--theme-text)] font-mono">UserNamespacesSupport=true</code> across{' '}
          <code className="text-[var(--theme-text)] font-mono">kube-apiserver</code> and{' '}
          <code className="text-[var(--theme-text)] font-mono">kubelet</code> in{' '}
          <code className="text-[var(--theme-text)] font-mono">/etc/rancher/k3s/config.yaml</code>. Combined with{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">bpfTokenProfiles</code>, K3s workloads can run inside isolated
          User Namespaces (<code className="text-[var(--theme-accent-hover)] font-mono">hostUsers: false</code>) and mount a delegated{' '}
          <code className="text-sky-400 font-mono">bpffs</code> directory at <code className="text-[var(--theme-text)] font-mono">/sys/fs/bpf</code>{' '}
          with <code className="text-[var(--theme-accent-hover)] font-mono">LIBBPF_BPF_TOKEN_PATH=/sys/fs/bpf</code>—loading XDP/TC/Socket
          networking eBPF programs while Axonwall BPF-LSM blocks <code className="text-rose-400 font-mono">kprobe/tracepoint/lsm</code>{' '}
          Ring-0 memory reads:
        </p>

        <CodeBlock
          title="Rootless K3s UserNS DaemonSet Using Linux 6.9+ BPF_TOKEN (axonwallctl ebpf render-k3s)"
          language="yaml"
          code={`apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: ebpf-packet-sensor
  namespace: default
spec:
  selector:
    matchLabels:
      app: ebpf-packet-sensor
  template:
    metadata:
      labels:
        app: ebpf-packet-sensor
    spec:
      hostUsers: false
      containers:
        - name: ebpf-packet-sensor
          image: ghcr.io/cilium/ebpf-sensor:latest
          env:
            - name: LIBBPF_BPF_TOKEN_PATH
              value: /sys/fs/bpf
          securityContext:
            allowPrivilegeEscalation: false
            capabilities:
              drop: ["ALL"]
              add: ["BPF", "NET_ADMIN"]
          volumeMounts:
            - name: delegated-bpffs
              mountPath: /sys/fs/bpf
      volumes:
        - name: delegated-bpffs
          hostPath:
            path: /run/axonwall/bpffs-tokens/k3s-net-safe
            type: Directory`}
        />
      </section>

      {/* Central Analytics Stack Helm Chart */}
      <section id="axonwall-analytics" className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Central Analytics Stack (<code className="font-mono text-[var(--theme-accent-hover)]">axonwall-analytics</code> Helm Chart)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Dedicated <code className="text-[var(--theme-accent-hover)] font-mono">k3s-storage</code> appliances can deploy the bundled{' '}
          <code className="text-[var(--theme-text)] font-mono">deploy/k8s/helm/axonwall-analytics</code> Helm chart backed by{' '}
          <code className="text-[var(--theme-text)] font-mono">axonwall-zfs-local</code> StorageClasses (via{' '}
          <code className="font-mono text-sky-300">values-homelab.yaml</code>, <code className="font-mono text-sky-300">values-standard.yaml</code>,
          or <code className="font-mono text-sky-300">values-enterprise.yaml</code>, or automatically during firstboot via{' '}
          <code className="font-mono text-[var(--theme-text)]">packaging/k3s-storage/02-axonwall-analytics-helmchart.yaml.example</code>).
          It deploys ClickHouse, VictoriaMetrics, VictoriaLogs, unprivileged <code className="font-mono text-[var(--theme-accent-hover)]">axonwalld --mode=collector</code>,
          and <code className="font-mono text-[var(--theme-accent-hover)]">axonwall-controller</code> so edge gateways stay free to route packets.
        </p>
      </section>
    </div>
  );
}
