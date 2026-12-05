import React from 'react';
import Link from 'next/link';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import {
  Cpu,
  Shield,
  Zap,
  Globe,
  ArrowRightLeft,
  Server,
  Terminal,
  Lock,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: 'Super-Slim Edge NGFW (Single-File UEFI UKI & Pure-Go PID 1) | Axonwall Documentation',
  description:
    'Technical documentation for the Axonwall Super-Slim Edge NGFW: a zero-surface, stateless UEFI Unified Kernel Image (UKI) running axonwall-satellite as pure-Go PID 1 with CONFIG_MODULES=n, pure-Go Cloud-Init, Dual-Stack IPv6, and Active-Standby Edge HA.',
};

export default function EdgeUkiNgfwDocPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <Cpu className="w-3.5 h-3.5" /> Zero-Surface Perimeter • Single-File UEFI UKI • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Super-Slim Edge NGFW (Single-File UEFI UKI)
        </h1>
        <p className="text-base text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          The Axonwall Super-Slim Edge NGFW (<code className="text-[var(--theme-accent-hover)] font-mono">axonwall-edge</code>) is a
          stateless, memory-only perimeter firewall engineered to sit directly on untrusted WAN links—either as a
          dedicated bare-metal/virtual appliance or as an isolated Hosted Edge VM orchestrated by an internal Axonwall
          host. By compiling a hardware-specific monolithic Linux 6.12 LTS kernel (<code className="text-[var(--theme-text)] font-mono">CONFIG_MODULES=n</code>)
          with <code className="text-[var(--theme-text)] font-mono">axonwall-satellite</code> embedded as a static pure-Go{' '}
          <strong className="text-[var(--theme-text)]">PID 1 (<code className="font-mono">/init</code>)</strong>, it eliminates every
          userland shell, package manager, and loadable kernel module.
        </p>
      </div>

      {/* 1. Zero-Surface Architecture */}
      <section id="architecture" className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 1. Zero-Surface Monolithic Architecture
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Traditional firewall distributions ship hundreds of userland binaries (<code className="text-[var(--theme-text)] font-mono">/bin/sh</code>,{' '}
          <code className="text-[var(--theme-text)] font-mono">bash</code>, <code className="text-[var(--theme-text)] font-mono">python</code>,{' '}
          <code className="text-[var(--theme-text)] font-mono">curl</code>, <code className="text-[var(--theme-text)] font-mono">sshd</code>,{' '}
          <code className="text-[var(--theme-text)] font-mono">libc.so</code>) and thousands of loadable kernel modules (<code className="text-[var(--theme-text)] font-mono">.ko</code>).
          If an attacker compromises a perimeter service, they immediately leverage those binaries for Living-off-the-Land
          (LotL) execution or load a kernel rootkit.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-accent-hover)] text-sm flex items-center gap-2">
              <Lock className="w-4 h-4" /> Zero Shell &amp; Zero LotL Surface
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              The initramfs contains <strong className="text-[var(--theme-text)]">only</strong> the static Go binary at{' '}
              <code className="text-[var(--theme-text)] font-mono">/init</code> (compiled with <code className="text-[var(--theme-text)] font-mono">CGO_ENABLED=0</code>)
              and TLS CA roots. No <code className="text-[var(--theme-text)] font-mono">/bin/sh</code>,{' '}
              <code className="text-[var(--theme-text)] font-mono">busybox</code>, <code className="text-[var(--theme-text)] font-mono">nft</code> CLI,{' '}
              <code className="text-[var(--theme-text)] font-mono">ip</code> CLI, or shared C libraries exist anywhere in the image.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-sky-400 text-sm flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Total LKM Immunity (CONFIG_MODULES=n)
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Loadable kernel module support is permanently compiled out of the kernel. The{' '}
              <code className="text-[var(--theme-text)] font-mono">init_module</code> and{' '}
              <code className="text-[var(--theme-text)] font-mono">finit_module</code> syscalls do not exist, making LKM rootkit
              insertion architecturally impossible.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-amber-400 text-sm flex items-center gap-2">
              <Zap className="w-4 h-4" /> Sub-1.2s UEFI Stub Boot into RAM
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Built with <code className="text-[var(--theme-text)] font-mono">CONFIG_EFI_STUB=y</code>, UEFI firmware or QEMU/KVM
              boots <code className="text-[var(--theme-text)] font-mono">axonwall-edge-sku-vm-virtio.efi</code> (~7.0 MB) directly
              into RAM in under 1.2 seconds without GRUB or any writable disk partition.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-purple-400 text-sm flex items-center gap-2">
              <Layers className="w-4 h-4" /> Pure-Go PID 1 Lifecycle
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              On boot, <code className="text-[var(--theme-text)] font-mono">engine/pid1.go</code> mounts{' '}
              <code className="text-[var(--theme-text)] font-mono">/proc</code>, <code className="text-[var(--theme-text)] font-mono">/sys</code>,
              and <code className="text-[var(--theme-text)] font-mono">/dev</code>, applies hardened kernel sysctls, pets{' '}
              <code className="text-[var(--theme-text)] font-mono">/dev/watchdog</code>, drives networking via raw netlink sockets,
              and performs sub-second signed <code className="text-[var(--theme-text)] font-mono">kexec_file_load(2)</code> UKI swaps
              when triggered via Hub <code className="text-[var(--theme-text)] font-mono">KEXEC_UPDATE</code> (<code className="text-[var(--theme-text)] font-mono">CONFIG_KEXEC=n</code>,{' '}
              <code className="text-[var(--theme-text)] font-mono">CONFIG_KEXEC_SIG_FORCE=y</code>).
            </p>
          </div>
        </div>
      </section>

      {/* 2. Pure-Go Netlink Data Plane & Dual-Stack IPv6 */}
      <section id="netlink-ipv6" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Globe className="w-6 h-6 text-sky-400" /> 2. Pure-Go Netlink Engine &amp; Dual-Stack IPv6
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Because no userland CLI tools exist inside the Edge UKI, <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-satellite</code>{' '}
          programs the Linux kernel directly over raw netlink sockets:
        </p>

        <ul className="space-y-3 text-xs text-[var(--theme-text)]">
          <li className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
            <strong className="text-[var(--theme-text)] block mb-1">
              1. Pure-Go <code className="text-[var(--theme-accent-hover)] font-mono">NETLINK_NFTABLES</code> Compiler (<code className="font-mono">engine/nft_netlink.go</code>)
            </strong>
            Translates desired firewall state into atomic netlink batch transactions—creating{' '}
            <code className="text-[var(--theme-text)] font-mono">table inet axonwall</code>, hardware-offloaded fastpath flowtables
            (<code className="text-[var(--theme-text)] font-mono">CONFIG_NF_FLOW_TABLE_INET=y</code>), stateful conntrack chains,
            SNAT masquerading, DNAT port forwards, and RFC 4890 Essential ICMPv6 Neighbor Discovery/PMTUD preservation.
          </li>
          <li className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
            <strong className="text-[var(--theme-text)] block mb-1">
              2. Pure-Go <code className="text-sky-400 font-mono">NETLINK_GENERIC</code> WireGuard Engine (<code className="font-mono">engine/wg_netlink.go</code>)
            </strong>
            Creates WireGuard interfaces, injects private keys, and updates peer endpoints and Rosenpass Post-Quantum
            PSKs directly via Generic Netlink without <code className="text-[var(--theme-text)] font-mono">wg</code> or{' '}
            <code className="text-[var(--theme-text)] font-mono">iproute2</code> binaries.
          </li>
          <li className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
            <strong className="text-[var(--theme-text)] block mb-1">
              3. Full Dual-Stack IPv6 &amp; Carrier Engine (<code className="font-mono">engine/ipv6.go</code> &amp; <code className="font-mono">engine/dhcp4.go</code>)
            </strong>
            Supports per-interface IPv6 modes (<code className="text-[var(--theme-text)] font-mono">disabled</code>,{' '}
            <code className="text-[var(--theme-text)] font-mono">auto</code>, <code className="text-[var(--theme-text)] font-mono">static</code>,{' '}
            <code className="text-[var(--theme-text)] font-mono">delegated</code>, <code className="text-[var(--theme-text)] font-mono">ula-only</code>),
            including a native RFC 8415 DHCPv6 client (<code className="text-[var(--theme-text)] font-mono">IA_NA</code> address
            assignment + <code className="text-[var(--theme-text)] font-mono">IA_PD</code> prefix delegation with deterministic{' '}
            <code className="text-[var(--theme-text)] font-mono">DUID-LL</code>), deterministic RFC 4193 ULA subnet generation, and
            an embedded RFC 4861/8106 Router Advertisement (RA + RDNSS) daemon for downstream LAN segments.
          </li>
          <li className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
            <strong className="text-[var(--theme-text)] block mb-1">
              4. Real-Time Memory Flow &amp; Drop Telemetry (<code className="font-mono">engine/flow_streamer.go</code>)
            </strong>
            Harvests live conntrack flows (<code className="text-[var(--theme-text)] font-mono">/proc/net/nf_conntrack</code>) and
            dropped packet logs (<code className="text-[var(--theme-text)] font-mono">/dev/kmsg</code>) in RAM and streams compressed
            batches (<code className="text-[var(--theme-text)] font-mono">EDGE_FLOW_BATCH</code>) over mTLS WebSockets to the
            central Axonwall Hub.
          </li>
        </ul>
      </section>

      {/* 3. Autonomous Pure-Go Cloud-Init */}
      <section id="cloud-init" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Terminal className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 3. Autonomous Zero-Touch Cloud-Init (Zero Python)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          The PID 1 binary includes a complete, pure-Go Cloud-Init engine (<code className="text-[var(--theme-accent-hover)] font-mono">engine/cloudinit.go</code>)
          that provisions the unmodified release <code className="text-[var(--theme-text)] font-mono">axonwall-edge-sku-vm-virtio.efi</code>{' '}
          image across any hypervisor or public cloud:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <div className="font-bold text-[var(--theme-text)]">NoCloud &amp; ConfigDrive</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Scans <code className="text-[var(--theme-text)] font-mono">/sys/class/block</code> for <code className="text-[var(--theme-text)] font-mono">cidata</code>{' '}
              or <code className="text-[var(--theme-text)] font-mono">config-2</code> volumes, mounts <code className="text-[var(--theme-text)] font-mono">iso9660</code>/<code className="text-[var(--theme-text)] font-mono">vfat</code>{' '}
              read-only (<code className="text-[var(--theme-text)] font-mono">MS_RDONLY|MS_NOEXEC</code>), parses{' '}
              <code className="text-[var(--theme-text)] font-mono">user-data</code> &amp; <code className="text-[var(--theme-text)] font-mono">network-config</code>{' '}
              (v1 &amp; v2 Netplan), and immediately unmounts.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <div className="font-bold text-[var(--theme-text)]">QEMU fw_cfg Direct Seed</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Reads <code className="text-[var(--theme-text)] font-mono">/sys/firmware/qemu_fw_cfg/by_name/opt/cloud-init/user-data/raw</code>{' '}
              directly from the hypervisor without attaching any virtual CD-ROM or block device.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <div className="font-bold text-[var(--theme-text)]">Cloud IMDS (169.254.169.254)</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Auto-acquires an RFC 2131 DHCPv4 lease on the primary NIC and probes OpenStack, Hetzner, DigitalOcean,
              AWS EC2 (IMDSv2 token + IMDSv1), GCP, and Azure metadata endpoints.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Example #cloud-config for Zero-Touch Edge UKI Provisioning"
          language="yaml"
          code={`#cloud-config
hostname: edge-fw-nyc-01
axonwall:
  hub: wss://10.0.0.2:2966/ws/satellite
  id: edge-fw-nyc-01
  token: ztp_axon_9f8e7d6c5b4a3f2e1d0c
  sku: sku-vm-virtio
  interfaces:
    - name: wan
      device: eth0
      role: wan
      address: dhcp
      ipv6Mode: auto
    - name: lan
      device: eth1
      role: lan
      address: 10.10.0.1/24
      ipv6Mode: delegated
  ha:
    enabled: true
    role: master
    syncInterface: eth1
    peerIp: 10.10.0.2
    virtualIps:
      - interface: eth1
        address: 10.10.0.254/24`}
        />
      </section>

      {/* 4. Active-Standby Edge HA & Hosted Edge Orchestration */}
      <section id="edge-ha-host" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <ArrowRightLeft className="w-6 h-6 text-amber-400" /> 4. Active-Standby Edge HA &amp; Hosted Edge VM Mode
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          The Edge NGFW supports two deployment topologies—both with sub-second Active-Standby High Availability and
          hardware watchdog enforcement (<code className="text-[var(--theme-text)] font-mono">/dev/watchdog</code> for QEMU{' '}
          <code className="text-[var(--theme-text)] font-mono">i6300esb</code> or Intel <code className="text-[var(--theme-text)] font-mono">iTCO_wdt</code>):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-text)] text-sm">Mode A: Dedicated Bare-Metal / Cloud VM</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Flash or boot <code className="text-[var(--theme-text)] font-mono">axonwall-edge-*.efi</code> directly on dedicated
              Intel N100/Xeon/ARM64 hardware or cloud VMs. Pair two Edge nodes with <code className="text-[var(--theme-text)] font-mono">EdgeHAEngine</code>{' '}
              for UDP heartbeat monitoring, automatic WAN carrier self-fencing on standby, LAN VIP takeover, and stateful
              conntrack synchronization.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-text)] text-sm">Mode B: Hosted Edge VM Inside Axonwall Host</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Configured under <code className="text-[var(--theme-accent-hover)] font-mono">hostedEdge:</code> in{' '}
              <code className="text-[var(--theme-accent-hover)] font-mono">/etc/axonwall/virt.yaml</code>. An Axonwall host binds the physical WAN port into an isolated{' '}
              <code className="text-[var(--theme-text)] font-mono">br-wan</code> bridge with host netfilter bypass and zero host IP addresses, then boots the Edge UKI directly inside a
              pinned QEMU/KVM micro-VM (<code className="text-[var(--theme-text)] font-mono">-kernel axonwall-edge-sku-vm-virtio.efi</code>). Untrusted WAN
              packets terminate inside the zero-shell micro-VM before ever reaching the host OS.
            </p>
          </div>
        </div>

        <CodeBlock
          title="/etc/axonwall/virt.yaml — Hosted Virtual Edge NGFW Schema"
          language="yaml"
          code={`hostedEdge:
  enabled: true
  placement: hosted-vm
  ukiSlot: A
  skuProfile: sku-vm-virtio
  vcpus: 2
  memoryMiB: 512
  wan:
    device: eth0
    address: dhcp
    ipv6Mode: auto
  lan:
    device: br-edge-lan
    address: 10.254.0.1/30
    ipv6Mode: delegated
  ha:
    enabled: true
    role: master
    syncInterface: br-edge-lan
    peerIp: 10.254.0.2
  portForwards:
    - protocol: tcp
      wanPort: 443
      targetIp: 10.254.0.2
      targetPort: 443
  ipv6Allow:
    - destCidr: 2001:db8:10::10/128
      protocol: tcp
      port: 443`}
        />
      </section>

      {/* 5. Hardware SKU Profiles */}
      <section id="sku-profiles" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Server className="w-6 h-6 text-[var(--theme-accent-hover)]" /> 5. Manufacturing Hardware SKU Profiles (5 Profiles)
        </h2>

        <div tabIndex={0} role="region" aria-label="Scrollable table" className="overflow-x-auto rounded-xl border border-[var(--theme-border)]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--theme-card)]/90 border-b border-[var(--theme-border)] text-[var(--theme-text)]">
                <th scope="col" className="py-3 px-4 font-bold">SKU Profile</th>
                <th scope="col" className="py-3 px-4 font-bold">Target Platform</th>
                <th scope="col" className="py-3 px-4 font-bold">Built-in Monolithic Drivers</th>
                <th scope="col" className="py-3 px-4 font-bold">Compiler Tuning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
              <tr>
                <td className="py-3 px-4 font-mono text-[var(--theme-accent-hover)] font-semibold">sku-vm-virtio</td>
                <td className="py-3 px-4">KVM / QEMU / Proxmox / Cloud Edge</td>
                <td className="py-3 px-4 font-mono">virtio_net, virtio_pci, i6300esb</td>
                <td className="py-3 px-4 font-mono">-march=x86-64, GOAMD64=v1</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-sky-400 font-semibold">sku-x86-intel-n100-i226</td>
                <td className="py-3 px-4">Intel Alder Lake-N (N100/N305) Branch Appliance</td>
                <td className="py-3 px-4 font-mono">igc (2.5GbE i226), igb, e1000e, iTCO_wdt</td>
                <td className="py-3 px-4 font-mono">-march=x86-64-v3 -mtune=alderlake</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-amber-400 font-semibold">sku-x86-enterprise-10g-25g</td>
                <td className="py-3 px-4">1U/2U Xeon &amp; EPYC Rack NGFW</td>
                <td className="py-3 px-4 font-mono">ixgbe (10G), i40e (25/40G), ice (100G), mlx5_core</td>
                <td className="py-3 px-4 font-mono">-march=x86-64-v3, GOAMD64=v3</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-purple-400 font-semibold">sku-arm64-router</td>
                <td className="py-3 px-4">ARM64 SoC Gateway (MT7988A / Marvell Armada)</td>
                <td className="py-3 px-4 font-mono">mt7530_dsa, mtk_eth_soc, mvpp2</td>
                <td className="py-3 px-4 font-mono">-mcpu=cortex-a73+crypto, GOARCH=arm64</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-[var(--theme-text)] font-semibold">base-hardened-ngfw</td>
                <td className="py-3 px-4">Baseline Hardened x86_64 Reference Kernel</td>
                <td className="py-3 px-4 font-mono">CONFIG_MODULES=n, nft_flow_table_inet, wireguard, efistub</td>
                <td className="py-3 px-4 font-mono">KSPP Hardened Baseline</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CodeBlock
          title={`Download & Boot the Official ${RELEASE_TAG} Edge UKI & Companion Initramfs in QEMU/KVM`}
          language="bash"
          code={`# 1. Download the signed Edge UKI and companion initramfs cpio from GitHub Releases
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall-edge-sku-vm-virtio.efi
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall-edge-sku-vm-virtio-initramfs.cpio.gz
wget https://github.com/axonwall/axonwall/releases/download/${RELEASE_TAG}/axonwall-edge-sku-vm-virtio.efi.sha256
sha256sum -c axonwall-edge-sku-vm-virtio.efi.sha256

# 2. Boot the single-file UKI directly into RAM (< 1.2s boot time, zero disk required)
qemu-system-x86_64 -enable-kvm -m 512M -smp 2 \\
  -kernel axonwall-edge-sku-vm-virtio.efi \\
  -device i6300esb -watchdog-action reset \\
  -netdev user,id=wan0 -device virtio-net-pci,netdev=wan0 \\
  -nographic

# 3. Build & PE-sign an Edge UKI for zero-POST signed kexec_file_load swaps, then push via Hub:
./packaging/edge-uki/build-edge-uki.sh --sku sku-vm-virtio --mode full-uki \\
  --kexec-sign-cert /etc/axonwall/certs/uki-sign.pem \\
  --kexec-sign-key /etc/axonwall/certs/uki-sign.key
curl -X POST https://hub.local:2966/api/v1/fleet/kexec \\
  -H "Content-Type: application/json" \\
  -d '{"satelliteId":"edge-vm-01","imageUrl":"https://hub.local/uki/axonwall-edge-sku-vm-virtio.efi","sha256":"<sha256>"}'`}
        />

        <Callout type="tip" title="Manage from Fleet Console, Neovim TUI, or Canonical YAML">
          Orchestrate Hosted Virtual Edge NGFWs via <code className="font-mono text-[var(--theme-accent-hover)]">hostedEdge:</code> in{' '}
          <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/virt.yaml</code> (<code className="font-mono text-[var(--theme-accent-hover)]">axonwall-config virt</code>),
          and manage remote/dedicated Edge UKI satellites under <code className="font-mono text-[var(--theme-accent-hover)]">fleet.nodes</code> in{' '}
          <code className="font-mono text-[var(--theme-accent-hover)]">/etc/axonwall/ha.yaml</code> or the Web Console at{' '}
          <code className="font-mono text-[var(--theme-accent-hover)]">/fleet</code>. For complete turnkey topology walkthroughs (including Home-Lab{' '}
          <code className="font-mono">zeus</code> + <code className="font-mono">ichabod</code>, Midrange Vault + K3s, and Production Dual Bare-Metal HA), see{' '}
          <Link href="/docs/deployment-guides" className="text-sky-300 underline hover:text-sky-200">
            Deployment Topologies &amp; Step-by-Step Guides
          </Link>.
        </Callout>
      </section>
    </div>
  );
}
