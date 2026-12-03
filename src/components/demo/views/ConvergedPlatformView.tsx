'use client';

import React, { useState, useRef } from 'react';
import {
  Database,
  Cpu,
  ArrowRightLeft,
  Lock,
  Unlock,
  CheckCircle2,
  RefreshCw,
  HardDrive,
  FileCode,
  Boxes,
  CloudUpload,
} from 'lucide-react';

interface ConvergedPlatformViewProps {
  initialSection?: 'storage' | 'compute' | 'migration';
}

export function ConvergedPlatformView({ initialSection = 'storage' }: ConvergedPlatformViewProps) {
  const [section, setSection] = useState<'storage' | 'compute' | 'migration'>(initialSection);
  const [banner, setBanner] = useState<string | null>(null);
  const [checkpointActive, setCheckpointActive] = useState(true);
  const [vaultLocked, setVaultLocked] = useState(false);
  const [cniMode, setCniMode] = useState<'cilium-ebpf' | 'flannel'>('cilium-ebpf');
  const [showLibvirtXml, setShowLibvirtXml] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<'proxmox' | 'truenas' | 'opnsense' | 'pfsense'>('proxmox');

  const SECTION_TABS = ['storage', 'compute', 'migration'] as const;
  const sectionTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleSectionTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % SECTION_TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + SECTION_TABS.length) % SECTION_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = SECTION_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setSection(SECTION_TABS[next]);
    sectionTabRefs.current[next]?.focus();
  };

  const notify = (msg: string) => {
    setBanner(msg);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
            <Database className="w-6 h-6 text-[var(--theme-accent)]" />
            <span>Converged OpenZFS 2.3 NAS, KVM/Libvirt, Cilium K3s &amp; Migration Studio</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
            Single bare-metal Linux 6.12 LTS platform replacing OPNsense, TrueNAS SCALE, Proxmox VE, and standalone K8s nodes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Converged platform sections"
          className="flex items-center gap-2 bg-[var(--theme-card)] p-1 rounded-xl border border-[var(--theme-border)] text-xs font-semibold"
        >
          {(
            [
              { key: 'storage', label: 'OpenZFS 2.3 NAS', active: 'bg-[var(--theme-accent)] text-[var(--theme-text)]' },
              { key: 'compute', label: 'KVM / LXC / Cilium K3s', active: 'bg-cyan-600 text-[var(--theme-text)]' },
              { key: 'migration', label: '9-Vendor Migration', active: 'bg-purple-600 text-[var(--theme-text)]' },
            ] as const
          ).map(({ key, label, active }, i) => (
            <button
              key={key}
              ref={(el) => {
                sectionTabRefs.current[i] = el;
              }}
              role="tab"
              id={`converged-tab-${key}`}
              aria-selected={section === key}
              aria-controls={`converged-panel-${key}`}
              tabIndex={section === key ? 0 : -1}
              onClick={() => setSection(key)}
              onKeyDown={(e) => handleSectionTabKeyDown(e, i)}
              className={`px-3 py-1.5 rounded-lg transition ${
                section === key ? active : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
              } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {banner && (
        <div
          role="status"
          className="p-3.5 rounded-xl bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-xs text-[var(--theme-accent)] flex items-center justify-between gap-2"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--theme-accent)] shrink-0" />
            {banner}
          </span>
          <button
            onClick={() => setBanner(null)}
            aria-label="Dismiss notification"
            className="min-w-6 min-h-6 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          >
            ✕
          </button>
        </div>
      )}

      {section === 'storage' && (
        <div role="tabpanel" id="converged-panel-storage" aria-labelledby="converged-tab-storage" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[var(--theme-text)] font-mono">tank (RAID-Z2 + Special &amp; Dedup NVMe)</h3>
                  <p className="text-xs text-[var(--theme-text-muted)]">6x 16TB SAS HDD + 2x Gen4 NVMe Special VDEV + 2x NVMe Fast Dedup</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-xs font-mono font-bold">
                  ONLINE • 99.4% ARC HIT
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block">Special Small-Blocks</span>
                  <span className="text-cyan-300">≤ 32K pinned to NVMe mirror</span>
                </div>
                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)] block">Pool Checkpoint</span>
                  <span className={checkpointActive ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)]'}>
                    {checkpointActive ? 'Armed (Rewind Ready)' : 'None'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--theme-border)] text-xs">
                <button
                  onClick={() => notify('Started OpenZFS scrub + NVMe TRIM across pool tank (0 checksum errors).')}
                  className="px-3 py-1.5 rounded-lg bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[var(--theme-accent)]" /> Scrub &amp; TRIM
                </button>
                <button
                  onClick={() => {
                    setCheckpointActive(!checkpointActive);
                    notify(
                      !checkpointActive
                        ? 'Created atomic pool-wide ZFS checkpoint on tank.'
                        : 'Discarded ZFS checkpoint on tank; space reclaimed.'
                    );
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                >
                  {checkpointActive ? 'Discard Checkpoint' : 'Create Checkpoint'}
                </button>
                <button
                  onClick={() => notify('Initiated non-blocking smartctl -t short self-test across /dev/nvme0n1..nvme3n1.')}
                  className="px-3 py-1.5 rounded-lg bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                >
                  <HardDrive className="w-3.5 h-3.5 inline mr-1" /> S.M.A.R.T. Short Test
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[var(--theme-text)]">Native Encrypted Datasets, SAN &amp; Rclone Cloud Sync</h3>
                <span className="text-xs font-mono text-amber-300">AES-256-GCM</span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] flex items-center justify-between">
                  <div>
                    <div className="text-[var(--theme-text)] font-bold">tank/vault-finance</div>
                    <div className="text-[var(--theme-text-muted)] text-[11px]">SMB3 Multichannel + VSS + Recycle • sec=krb5p NFSv4</div>
                  </div>
                  <button
                    onClick={() => {
                      setVaultLocked(!vaultLocked);
                      notify(
                        !vaultLocked
                          ? 'Unloaded ZFS AES-256-GCM key and unmounted tank/vault-finance.'
                          : 'Loaded ZFS AES-256-GCM key and mounted tank/vault-finance.'
                      );
                    }}
                    className={`px-2.5 py-1 rounded border flex items-center gap-1 ${
                      vaultLocked
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                        : 'bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)]'
                    } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                  >
                    {vaultLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                    {vaultLocked ? 'Unlock Key' : 'Lock Key'}
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] flex items-center justify-between">
                  <div>
                    <div className="text-cyan-300 font-bold">iqn.2026-10.io.axonwall:san.lun0</div>
                    <div className="text-[var(--theme-text-muted)] text-[11px]">ZVOL /dev/zvol/tank/vm-lun0 (4K block, CHAP ACL)</div>
                  </div>
                  <span className="text-[var(--theme-accent)]">3260/TCP ACTIVE</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] flex items-center justify-between">
                  <div>
                    <div className="text-[var(--theme-text)] font-bold">rclone: nightly-b2-crypt</div>
                    <div className="text-[var(--theme-text-muted)] text-[11px]">/mnt/tank/shares → b2://axonwall-dr (Client-Side Crypt)</div>
                  </div>
                  <button
                    onClick={() => notify('Executed encrypted rclone sync nightly-b2-crypt (delta 142.8 MB pushed in 1.9s).')}
                    className="px-2.5 py-1 rounded bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-sans font-semibold flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                  >
                    <CloudUpload className="w-3.5 h-3.5" /> Sync Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {section === 'compute' && (
        <div role="tabpanel" id="converged-panel-compute" aria-labelledby="converged-tab-compute" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[var(--theme-text)] flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" /> KVM/QEMU Hypervisor &amp; Libvirt Domain XML
                </h3>
                <button
                  onClick={() => setShowLibvirtXml(!showLibvirtXml)}
                  className="px-2.5 py-1 rounded-lg bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-xs text-amber-300 font-mono flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                >
                  <FileCode className="w-3.5 h-3.5" /> {showLibvirtXml ? 'Hide XML' : 'Export Libvirt XML'}
                </button>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300 font-bold">VM 101 • win11-secops-vdi</span>
                    <span className="text-[var(--theme-accent)]">RUNNING • QGA 10.0.20.41</span>
                  </div>
                  <div className="text-[var(--theme-text-muted)] text-[11px]">
                    OVMF SecureBoot + swtpm v2.0 • 8 vCPU (pinned 0-7) • 16GB 2M Hugepages • VirtioFS /mnt/tank/shared • VNIC SG: sg-workstation
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1 font-sans">
                    <button
                      onClick={() => notify('Created instant zero-copy ZFS linked clone VM 201 (tank/vm-101-disk0@clone -> tank/vm-201-disk0) in 42ms.')}
                      className="px-2.5 py-1 rounded bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                    >
                      Zero-Copy Clone
                    </button>
                    <button
                      onClick={() => notify('Completed incremental ZFS ZVOL send/recv + QEMU QMP live migration of VM 101 to ha-peer-02 (downtime 18ms).')}
                      className="px-2.5 py-1 rounded bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                    >
                      QMP Live Migrate
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)]">
                  <div className="flex items-center justify-between">
                    <span className="text-purple-300 font-bold">LXC 204 • cilium-sensor-ct (Unprivileged UserNS)</span>
                    <span className="text-[var(--theme-accent)]">BPF_TOKEN: network-dataplane</span>
                  </div>
                  <div className="text-[var(--theme-text-muted)] text-[11px] mt-1">
                    Linux 6.9+ bpffs token mounted • XDP/TC allowed • kprobe/tracepoint/lsm blocked by CO-RE BPF-LSM
                  </div>
                </div>
              </div>

              {showLibvirtXml && (
                <pre className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-xl p-3 text-[11px] font-mono text-cyan-200 overflow-x-auto">{`<domain type="kvm">
  <name>vm-101-win11-secops-vdi</name>
  <memory unit="MiB">16384</memory>
  <memoryBacking><hugepages/><source type="memfd"/><access mode="shared"/></memoryBacking>
  <os firmware="efi"><loader secure="yes">/usr/share/OVMF/OVMF_CODE_4M.ms.fd</loader></os>
  <devices>
    <tpm model="tpm-crb"><backend type="emulator" version="2.0"/></tpm>
    <filesystem type="mount" accessmode="passthrough"><driver type="virtiofs"/><target dir="zfs-shared"/></filesystem>
  </devices>
</domain>`}</pre>
              )}
            </div>

            <div className="p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[var(--theme-text)] flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-[var(--theme-accent)]" /> Embedded HA K3s + Cilium eBPF &amp; Converged Ingress
                </h3>
                <span className="text-xs font-mono text-sky-300">{cniMode}</span>
              </div>

              <p className="text-xs text-[var(--theme-text-muted)]">
                Workloads with <code className="text-[var(--theme-accent)] font-mono">ingressHostname</code> auto-synthesize split-horizon Unbound DNS records, HAProxy TLS SNI backends, and FRR BGP ServiceLB VIP routes.
              </p>

              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => {
                    setCniMode('cilium-ebpf');
                    notify('Switched K3s CNI to Cilium eBPF (--flannel-backend=none --disable-kube-proxy + Hubble + FRR BGP peering).');
                  }}
                  aria-pressed={cniMode === 'cilium-ebpf'}
                  className={`px-3 py-1.5 rounded-lg border font-mono ${
                    cniMode === 'cilium-ebpf'
                      ? 'bg-sky-500/20 border-sky-500/40 text-sky-300'
                      : 'bg-[var(--theme-bg)] border-[var(--theme-border)] text-[var(--theme-text-muted)]'
                  } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                >
                  Cilium eBPF (Kube-Proxy-Less)
                </button>
                <button
                  onClick={() => {
                    setCniMode('flannel');
                    notify('Switched K3s CNI to Flannel WireGuard-Native mesh.');
                  }}
                  aria-pressed={cniMode === 'flannel'}
                  className={`px-3 py-1.5 rounded-lg border font-mono ${
                    cniMode === 'flannel'
                      ? 'bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] text-[var(--theme-accent)]'
                      : 'bg-[var(--theme-bg)] border-[var(--theme-border)] text-[var(--theme-text-muted)]'
                  } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                >
                  Flannel WireGuard
                </button>
              </div>

              <div className="p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] text-xs font-mono space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text)] font-bold">immich-photos (axonwall-replicated-ha 200Gi)</span>
                  <span className="text-cyan-300">https://photos.axonwall.local</span>
                </div>
                <div className="text-[var(--theme-text-muted)] text-[11px]">
                  Auto-provisioned: Unbound A/AAAA → 192.168.1.1 • HAProxy fe_converged_tls SNI ACL • ServiceLB BGP 192.168.1.241/32
                </div>
              </div>

              <button
                onClick={() => notify('Saved embedded K3s etcd snapshot etcd-snap-2026-11-11 and replicated encrypted copy to S3 vault.')}
                className="px-3 py-1.5 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-xs font-semibold text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                Save Etcd Snapshot (Local + S3)
              </button>
            </div>
          </div>
        </div>
      )}

      {section === 'migration' && (
        <div role="tabpanel" id="converged-panel-migration" aria-labelledby="converged-tab-migration" tabIndex={0} className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[var(--theme-text)] flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-purple-400" /> 9-Vendor Unified Appliance Migration Studio
              </h3>
              <p className="text-xs text-[var(--theme-text-muted)]">
                Non-destructively merge OPNsense/pfSense firewalls, Proxmox VE 8.x hypervisors, and TrueNAS SCALE storage appliances into one DesiredState YAML bundle.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
              {(['proxmox', 'truenas', 'opnsense', 'pfsense'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setSelectedVendor(v)}
                  aria-pressed={selectedVendor === v}
                  className={`px-2.5 py-1 rounded-lg border uppercase ${
                    selectedVendor === v
                      ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                      : 'bg-[var(--theme-bg)] border-[var(--theme-border)] text-[var(--theme-text-muted)]'
                  } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] text-xs font-mono text-[var(--theme-text)] overflow-x-auto">
            {selectedVendor === 'proxmox'
              ? `# Parsed Proxmox VE 8.x Cluster Bundle (/etc/pve/qemu-server/*.conf + lxc/*.conf + firewall/cluster.fw)
✓ Imported 4 KVM Virtual Machines (OVMF UEFI, swtpm v2.0, VirtIO ZVOLs, PCIe VFIO passthrough)
✓ Imported 3 Unprivileged LXC Containers -> mapped to /etc/axonwall/virt.yaml
✓ Imported 2 Bridges (vmbr0, vmbr1) + 3 Security Groups -> compiled to per-VNIC nftables chains`
              : selectedVendor === 'truenas'
              ? `# Parsed TrueNAS SCALE SQLite/JSON Configuration Export
✓ Imported 2 OpenZFS Pools (tank RAID-Z2 + Special NVMe VDEV) & 9 Datasets (AES-256-GCM preserved)
✓ Imported 6 SMB3 Shares (shadow_copy2, vfs_fruit Time Machine, vfs_recycle) & 4 Kerberos NFSv4 Exports
✓ Imported 2 iSCSI ZVOL Targets + 3 Encrypted rclone Cloud Sync Tasks -> /etc/axonwall/storage.yaml`
              : selectedVendor === 'opnsense'
              ? `# Parsed OPNsense config.xml (MVC + Legacy Rules, Aliases, WireGuard, Kea DHCPv4/v6 & Unbound)
✓ Imported 7 VLAN Interfaces, 14 Aliases, 38 Stateful Rules (0 shadowed rules detected)
✓ Imported NPTv6 + 1:1 BINAT + Outbound NAT + Kea DHCPv6 IA_PD scopes -> /etc/axonwall/firewall.yaml`
              : `# Parsed pfSense Plus XML Backup
✓ Imported Multi-WAN Gateway Groups, FRR BGP Neighbors, OpenVPN -> ovpn-dco Kernel Offload
✓ Imported Static DHCP Reservations & Split-Horizon Unbound Host Overrides -> Ready for 120s Commit-Confirm`}
          </pre>

          <button
            onClick={() =>
              notify(
                `Merged ${selectedVendor.toUpperCase()} configuration non-destructively into DesiredState buffer with 60s Commit-Confirm protection.`
              )
            }
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          >
            Stage Non-Destructive Multi-Appliance Merge
          </button>
        </div>
      )}
    </div>
  );
}
