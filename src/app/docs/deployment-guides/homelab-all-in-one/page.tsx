import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Cpu,
  Shield,
  Terminal,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Network,
  Activity,
} from 'lucide-react';
import { Callout } from '../../components/Callout';
import { CodeBlock } from '../../components/CodeBlock';
import { HomelabPacketFlowSvg } from '../../components/DeploymentCharts';
import { RELEASE_TAG } from '@/lib/release';
import homelabImg from '../assets/homelab-all-in-one.png';

export const metadata = {
  title: 'Home-Lab All-in-One Setup Guide (Virtualized UKI zeus + Full Stack) | Axonwall Documentation',
  description:
    'Complete step-by-step guide to deploying Axonwall on a single host (ichabod) with a virtualized Edge UKI perimeter firewall (zeus, 10.11.5.3 / VIP 10.11.5.1), ZFS NAS, K3s, VPN, and automatic Keepalived failover.',
};

export default function HomelabAllInOneGuidePage() {
  return (
    <div className="space-y-12">
      {/* Breadcrumb & Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)] pb-8">
        <Link
          href="/docs/deployment-guides"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-hover)] transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Deployment Topologies
        </Link>
        <div className="block">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" /> Tier 1 Guide • Single Host All-in-One • {RELEASE_TAG}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Home-Lab All-in-One Setup Guide (Virtualized UKI <code className="font-mono text-sky-300">zeus</code> + Full Host)
        </h1>
        <p className="text-base text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Run the entire Axonwall stack—zero-surface WAN perimeter firewall, DNS/DHCP, WireGuard/OpenVPN, HAProxy,
          OpenZFS storage, Kubernetes (K3s), and Vigilante SOC—on a single mini-PC, workstation, or homelab server (<code className="font-mono text-[var(--theme-text)]">ichabod</code>)
          while keeping untrusted WAN packets completely isolated from the host OS inside the RAM-only <code className="font-mono text-sky-300">zeus</code> UKI micro-VM.
        </p>
      </div>

      {/* Isometric Illustration & SVG Packet Flow */}
      <section className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-card)]">
          <Image
            src={homelabImg}
            alt="Axonwall Home-Lab All-in-One isometric diagram: ISP ONT into cyan virtualized UKI module zeus inside single chassis with emerald host stack and LAN switch"
            className="w-full h-auto object-cover"
            priority
          />
        </div>
        <HomelabPacketFlowSvg />
      </section>

      {/* Reference Addressing Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Network className="w-6 h-6 text-sky-400" /> Reference IP &amp; Interface Plan
        </h2>
        <div tabIndex={0} role="region" aria-label="Home-lab IP plan table" className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[var(--theme-border)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--theme-card)] text-[var(--theme-text-muted)] uppercase text-[10px] tracking-wider border-b border-[var(--theme-border)]">
              <tr>
                <th scope="col" className="p-3">Node / Role</th>
                <th scope="col" className="p-3">Interface / Bridge</th>
                <th scope="col" className="p-3">Address</th>
                <th scope="col" className="p-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr>
                <td className="p-3 font-semibold text-sky-300 font-mono">zeus (VM 100 UKI WAN)</td>
                <td className="p-3 font-mono">eth0 ↔ tap-edge-wan ↔ br-wan (enp2s0)</td>
                <td className="p-3 font-mono">DHCPv4 + IPv6 PD /56</td>
                <td className="p-3">Terminates ISP uplink; host <code className="font-mono">enp2s0</code> has zero L3 IPs</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-sky-300 font-mono">zeus (VM 100 UKI Mgmt)</td>
                <td className="p-3 font-mono">eth1 ↔ tap-edge-lan ↔ br-lan</td>
                <td className="p-3 font-mono">10.11.5.3/24</td>
                <td className="p-3">Dedicated mTLS satellite control &amp; Keepalived health-check IP</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-300 font-mono">Default LAN Gateway VIP</td>
                <td className="p-3 font-mono">eth1 (primary) / br-lan (failover)</td>
                <td className="p-3 font-mono">10.11.5.1/24</td>
                <td className="p-3">Owned by <code className="font-mono">zeus</code> normally; floats to <code className="font-mono">ichabod</code> if <code className="font-mono">zeus</code> stalls</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-300 font-mono">ichabod (Host Appliance)</td>
                <td className="p-3 font-mono">br-lan (enp3s0)</td>
                <td className="p-3 font-mono">10.11.5.2/24 (GW 10.11.5.1)</td>
                <td className="p-3">Web UI, mTLS hub (<code className="font-mono">:2966</code>), Unbound DNS, Kea DHCP, ZFS, K3s, VPN</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Step 1 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 1: Cabling &amp; Full Edition Install
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-[var(--theme-text-muted)]">
          <li>Connect your ISP modem/ONT to <code className="font-mono text-[var(--theme-text)]">enp2s0</code> (WAN) and your LAN switch to <code className="font-mono text-[var(--theme-text)]">enp3s0</code>.</li>
          <li>Boot the <strong className="text-[var(--theme-text)]">Axonwall Full Edition ISO</strong>, select your ZFS mirror or single-NVMe root pool (<code className="font-mono">tank</code>), set hostname to <code className="font-mono">ichabod</code>, and assign an initial management IP on <code className="font-mono">enp3s0</code> (<code className="font-mono">10.11.5.2/24</code>).</li>
          <li>Confirm hardware virtualization (Intel VT-x / AMD-V) is enabled so <code className="font-mono">/dev/kvm</code> exists for <code className="font-mono">zeus</code>.</li>
        </ol>
        <CodeBlock
          title="Verify KVM Acceleration & Network Devices"
          language="bash"
          code={`ls -l /dev/kvm && ip -br link show`}
        />
      </section>

      {/* Step 2 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 2: Enable All-in-One Core Roles &amp; Plugins
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Fresh installs start lean with only <code className="font-mono">core-firewall</code> active. Enable virtualization, high availability (for automatic <code className="font-mono">10.11.5.1</code> VIP failover), ZFS NAS, K3s, and Vigilante SOC via CLI or Web Console (<code className="font-mono">System → Plugins</code>):
        </p>
        <CodeBlock
          title="Enable Core Roles on ichabod"
          language="bash"
          code={`sudo axonwallctl plugin enable core-virt high-availability core-nas core-k3s core-vigilante etckeeper-audit`}
        />
      </section>

      {/* Step 3 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 3: Delegate WAN (<code className="font-mono">wan-delegated</code>) &amp; Configure <code className="font-mono">br-lan</code>
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Setting the WAN interface role to <code className="font-mono text-sky-300">wan-delegated</code> ensures{' '}
          <code className="font-mono">axonwalld</code> attaches <code className="font-mono">enp2s0</code> to <code className="font-mono">br-wan</code> with a locally administered MAC (avoiding L2 MAC duplication with <code className="font-mono">zeus</code>), drops host-originated WAN frames in <code className="font-mono">table bridge axonwall_wan</code>, and routes <code className="font-mono">ichabod</code> via <code className="font-mono">10.11.5.1</code>.
        </p>
        <CodeBlock
          title="/etc/axonwall/interfaces.yaml"
          language="yaml"
          code={`version: 1
interfaces:
  - name: wan
    device: enp2s0
    role: wan-delegated
    type: dhcp
    enabled: true
    mtu: 1500
    ipv6Mode: disabled
  - name: lan
    device: br-lan
    role: lan
    type: static
    enabled: true
    ipv4Address: 10.11.5.2/24
    ipv4Gateway: 10.11.5.1
    dhcpServer: true
    mtu: 1500
    ipv6Mode: delegated`}
        />
      </section>

      {/* Step 4 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 4: Define Virtualized Edge UKI <code className="font-mono text-sky-300">zeus</code> in <code className="font-mono">/etc/axonwall/virt.yaml</code>
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Configure <code className="font-mono">hostedEdge</code> with <code className="font-mono">hostname: zeus</code>,{' '}
          dual LAN IPs (<code className="font-mono">10.11.5.3/24</code> management + <code className="font-mono">10.11.5.1/24</code> gateway VIP),
          inbound port forwards back to <code className="font-mono">10.11.5.2</code> (HAProxy, WireGuard, OpenVPN), and return routes for any VPN/OPT subnets hosted on <code className="font-mono">ichabod</code>:
        </p>
        <CodeBlock
          title="/etc/axonwall/virt.yaml (hostedEdge section)"
          language="yaml"
          code={`hostedEdge:
  enabled: true
  hostname: zeus
  placement: hosted
  ukiSlot: A
  skuProfile: sku-vm-virtio
  vcpus: 2
  memoryMiB: 256
  wan:
    hostDevice: enp2s0
    bridgeName: br-wan
    attachMode: bridge
    macAddress: 60:be:b4:08:9c:34   # Matches ISP/modem MAC if cloned
    ipv4Mode: dhcp
    ipv6Mode: auto
    ipv6RequestPrefix: 56
  lan:
    bridgeName: br-lan
    hostDevices:
      - enp3s0
    edgeAddress: 10.11.5.1/24       # Default gateway VIP for LAN clients
    edgeMgmtAddress: 10.11.5.3/24   # Fixed management & Keepalived probe IP (zeus)
    hostAddress: 10.11.5.2/24       # ichabod Hub mTLS IP (wss://10.11.5.2:2966)
    ipv6Mode: delegated
  portForwards:
    - proto: tcp
      wanPort: 443
      targetIp: 10.11.5.2
      targetPort: 443
      comment: HAProxy HTTPS Ingress
    - proto: udp
      wanPort: 51280
      targetIp: 10.11.5.2
      targetPort: 51280
      comment: WireGuard wg0
  routes:
    - destination: 10.11.4.0/24
      gateway: 10.11.5.2
      device: eth1
      comment: Return route for WireGuard clients`}
        />
      </section>

      {/* Step 5 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)]">
          Step 5: Configure <code className="font-mono">VI_LAN_EDGE_FAILOVER</code> &amp; Internal DNS for <code className="font-mono">zeus</code>
        </h2>
        <p className="text-sm text-[var(--theme-text-muted)]">
          Set Keepalived to <code className="font-mono">role: backup</code> watching <code className="font-mono">trackHostedEdgeIp: 10.11.5.3</code> so{' '}
          <code className="font-mono">ichabod</code> stays in <code className="font-mono">FAULT</code> while <code className="font-mono">zeus</code> is healthy,
          and add a DNS host override so <code className="font-mono">zeus.thalhalla.net</code> resolves to <code className="font-mono">10.11.5.3</code>:
        </p>
        <CodeBlock
          title="/etc/axonwall/ha.yaml & /etc/axonwall/services.yaml snippets"
          language="yaml"
          code={`# /etc/axonwall/ha.yaml
ha:
  enabled: true
  nodeRole: master
  role: backup
  peerAddress: ""
  peerPort: 2966
  vrrpInstances:
    - name: VI_LAN_EDGE_FAILOVER
      vrid: 51
      interface: br-lan
      priority: 100
      nopreempt: false
      virtualIps:
        - 10.11.5.1/24
      trackHostedEdgeIp: 10.11.5.3

# /etc/axonwall/services.yaml (dns section)
dns:
  enabled: true
  hostOverrides:
    - hostname: zeus
      domain: thalhalla.net
      ip: 10.11.5.3
      description: Hosted Edge UKI NGFW (zeus)`}
        />
        <Callout type="warning" title="Keep /etc/axonwall/*.yaml Group Permissions Intact">
          If you edit YAML files directly on disk, keep mode <code className="font-mono">0660</code> and ownership{' '}
          <code className="font-mono">axonwall:axonwall-api</code> so both <code className="font-mono">axonwall-ui</code> and{' '}
          <code className="font-mono">axonwallctl</code> can read and persist updates seamlessly.
        </Callout>
      </section>

      {/* Step 6 */}
      <section className="space-y-4 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Activity className="w-6 h-6 text-emerald-400" /> Step 6: Validate, Apply &amp; Run End-to-End Verification
        </h2>
        <CodeBlock
          title="Apply Bundle, Verify mTLS Enrollment, Run Forwarding Probe & Failover Drill"
          language="bash"
          code={`# 1. Validate schemas and apply (Confirm is gated automatically by the br-lan forwarding probe)
sudo axonwallctl validate
sudo axonwallctl apply --auto-confirm

# 2. Verify zeus enrolled over mTLS & holds 10.11.5.1 (ichabod holds only 10.11.5.2)
sudo journalctl -u axonwall-controller -n 15 --no-pager | grep -E "Satellite|zeus"
ip -4 addr show br-lan
dig +short zeus.thalhalla.net @10.11.5.2

# 3. Verify br-lan L2 accept rule sits BEFORE scoped ft_fastpath (prevents K3s br_netfilter drops)
sudo nft list chain inet axonwall forward | head -n 20

# 4. Run explicit LAN-client netns forwarding probe (ICMP + DNS + HTTP + HTTPS)
TOK=$(sudo tr -d '\\n' < /etc/axonwall/agent.token)
sudo curl -sS --unix-socket /run/axonwall/agent-api.sock \\
  -H "X-Axonwall-Agent-Token: $TOK" -X POST http://localhost/v1/diagnostics/forwarding-probe`}
        />

        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-[var(--theme-text)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-emerald-300">Ready to scale out?</strong> When your storage or Kubernetes workloads outgrow a single chassis, move backups to a dedicated Vault and scale workers out using the Midrange Cluster guide.
            </span>
          </div>
          <Link
            href="/docs/deployment-guides/midrange-cluster"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold whitespace-nowrap hover:bg-emerald-500/30 transition"
          >
            Midrange Guide <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
