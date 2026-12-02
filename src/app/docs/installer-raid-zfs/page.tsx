import React from 'react';
import Link from 'next/link';
import { HardDrive, Layers, RefreshCw, CheckCircle2, ShieldAlert, Cpu, Terminal, Palette, Lock } from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { RELEASE_TAG, RELEASE_VERSION } from '@/lib/release';

export const metadata = {
  title: 'Next-Gen Installer, Multi-Disk RAID, LUKS2+TPM2, Btrfs & ZFSBootMenu | Axonwall Documentation',
  description:
    `Documentation for Axonwall ${RELEASE_TAG} bare-metal installation: axonwall-console --install Express/Custom TUI, --unattended automation, 4 unified editions (axonwall, minimal, vault, k3s-storage), [P] Curated Starter Packs (starter-packs.seed), Smart Disk Tiering, LUKS2 + TPM 2.0 PCR 0+2+7 auto-unlock, Btrfs + Snapper Root RAID-1, and ZFSBootMenu v3.1.0 Boot Environments.`,
};

export default function InstallerRaidZfsDocPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Bare-Metal Installer &amp; Boot Engines • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Next-Gen Installer, Multi-Disk RAID, Btrfs &amp; ZFSBootMenu
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Deploy unbrickable bare-metal appliances via the interactive <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-console --install</code> TUI or zero-touch <code className="text-[var(--theme-accent-hover)] font-mono">--unattended</code> manifests. Choose across four unified editions—<code className="text-[var(--theme-text)] font-mono">axonwall</code> (Converged NGFW), <code className="text-amber-300 font-mono">minimal</code> (Reduced Attack Surface), <code className="text-[var(--theme-text)] font-mono">vault</code> (Immutable S3 Backup), and <code className="text-cyan-300 font-mono">k3s-storage</code> (Barebones K3s + OpenZFS/OpenEBS)—paired with Smart NVMe/SSD/HDD tiering, LUKS2 + TPM 2.0 auto-unlock, <code className="text-[var(--theme-accent-hover)] font-mono">mdadm</code> RAID-1 A/B slots, in-kernel <strong className="text-cyan-300">Btrfs + Snapper Root</strong>, or native ZFSBootMenu v3.1.0 Root-on-ZFS Boot Environments.
        </p>
      </div>

      {/* Next-Gen TUI Installer & Unattended Mode */}
      <section id="next-gen-installer" className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Terminal className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Next-Gen Installer TUI, Unified Editions &amp; Smart Tiering
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Booting the unified <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-debian13-amd64.iso</code> launches{' '}
          <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-console --install</code> directly on VGA and serial (<code className="text-[var(--theme-text)] font-mono">ttyS0</code>) consoles:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-accent-hover)] text-sm">Express 1-Click vs. 5-Step Custom Wizard + Starter Packs</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              <strong>Express Mode</strong> inspects hardware topology and provisions Lean Router/NGFW Core defaults in a single confirmation.{' '}
              <strong>5-Step Custom Wizard</strong> walks operators through (1) Edition (<code className="text-[var(--theme-text)] font-mono">axonwall</code> Lean Router/NGFW Core with optional <code className="text-[var(--theme-accent-hover)] font-mono">[P] Starter Packs</code>, <code className="text-[var(--theme-text)] font-mono">minimal</code> Zero-Role Host, <code className="text-[var(--theme-text)] font-mono">vault</code> S3 Immutable Backup, or <code className="text-cyan-300 font-mono">k3s-storage</code> Barebones K3s + OpenZFS/OpenEBS Host), (2) Boot Mode (<code className="text-[var(--theme-text)] font-mono">ab</code>, <code className="text-[var(--theme-text)] font-mono">zbm</code>, <code className="text-[var(--theme-text)] font-mono">btrfs</code>, or <code className="text-[var(--theme-text)] font-mono">rolling</code>), (3) Smart Disk Tiering, (4) LUKS2 + TPM 2.0 Encryption, and (5) Initial Management NIC &amp; Credentials.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-sky-400 text-sm">Smart Disk Tiering (NVMe / SSD / HDD)</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Automatically classifies block devices by rotational media, NVMe namespace speed, and capacity—assigning fast NVMe devices to OS boot mirrors, dedicated ZFS SLOG (<code className="text-[var(--theme-text)] font-mono">logDisks</code>), and L2ARC (<code className="text-[var(--theme-text)] font-mono">cacheDisks</code>), while grouping bulk SAS/SATA drives into RAID-Z/dRAID <code className="text-[var(--theme-text)] font-mono">dataDisks</code> and <code className="text-[var(--theme-text)] font-mono">spareDisks</code>.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-amber-400 text-sm flex items-center gap-1.5">
              <Lock className="w-4 h-4" /> LUKS2 + TPM 2.0 Auto-Unlock (PCRs 0+2+7)
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Optional full-disk/pool at-rest encryption formats backing partitions with AES-256-XTS LUKS2 and seals a hardware recovery key into the onboard TPM 2.0 via <code className="text-[var(--theme-text)] font-mono">systemd-cryptenroll</code> bound to <strong>PCRs 0 + 2 + 7</strong> (UEFI firmware, Option ROMs, and Secure Boot state), enabling unattended reboots that fail closed if hardware or boot chain is tampered with.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-purple-400 text-sm">Unattended YAML &amp; Cloud-Init ISO Export</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Automate mass fleet rollouts via <code className="text-[var(--theme-text)] font-mono">axonwall-console --install --unattended &lt;config.yaml|https://...&gt;</code>, or generate a bootable NoCloud seed image with <code className="text-[var(--theme-text)] font-mono">axonwallctl cloudinit export --iso -o cidata.iso</code>.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Interactive, Unattended & Cloud-Init Provisioning Commands"
          language="bash"
          code={`# Launch interactive TUI installer (Express 1-Click or 5-Step Custom Wizard)
sudo axonwall-console --install

# Automated zero-touch installation from local YAML or HTTPS provisioning endpoint
sudo axonwall-console --install --unattended https://provision.corp.internal/fw-branch-04.yaml

# Export a NoCloud seed ISO (cidata.iso) from an existing or staged configuration
axonwallctl cloudinit export --iso -o cidata.iso`}
        />
      </section>

      {/* Overview */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <HardDrive className="w-6 h-6 text-[var(--theme-accent-hover)]" /> System Disk Mirroring vs. Dedicated ZFS Storage
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          When installing Axonwall on servers with two or more disks, administrators can mirror the core operating system across disks using hardware or kernel RAID-1, while partitioning the remaining disk capacity for OpenZFS:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center gap-2 font-bold text-[var(--theme-text)] text-base">
              <Layers className="w-5 h-5 text-[var(--theme-accent-hover)]" />
              <span>Multi-Disk System RAID-1</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Mirrors the entire Axonwall OS layout across 2+ member disks. Each disk contains cloned UEFI ESP partitions, Slot A (<code className="text-[var(--theme-text)]">axon_root_a</code> on <code className="text-[var(--theme-text)]">/dev/md0</code>), Slot B (<code className="text-[var(--theme-text)]">axon_root_b</code> on <code className="text-[var(--theme-text)]">/dev/md1</code>), Swap (<code className="text-[var(--theme-text)]">/dev/md2</code>), and Persistent Data (<code className="text-[var(--theme-text)]">/dev/md3</code>).
            </p>
            <ul className="text-xs text-[var(--theme-text)] list-disc list-inside space-y-1">
              <li>GRUB bootloader installed on every mirror member</li>
              <li>Survives complete drive loss without loss of firmware watchdog</li>
              <li>Automatic array sync with write-intent bitmaps</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center gap-2 font-bold text-[var(--theme-text)] text-base">
              <HardDrive className="w-5 h-5 text-[var(--theme-accent-hover)]" />
              <span>Dedicated ZFS Storage Allocation</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Instead of consuming the whole disk for the root filesystem, the installer lets you carve out a dedicated ZFS storage slice labeled <code className="text-[var(--theme-accent-hover)] font-mono">axon_zfs_1</code> (or across all member disks in RAID setups).
            </p>
            <ul className="text-xs text-[var(--theme-text)] list-disc list-inside space-y-1">
              <li>Specify fixed gigabytes (e.g. 500 GB) or -1 for all remaining disk space</li>
              <li>Select ZFS RAID topology: Stripe, Mirror, RAID-Z1, RAID-Z2, RAID-Z3, or dRAID</li>
              <li>Bootstrap spec saved to <code className="text-[var(--theme-text)]">/var/lib/axonwall/install-zfs.json</code></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Installer Flow */}
      <section className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Terminal className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Step-by-Step Installer Walkthrough
        </h2>

        <div className="space-y-4">
          <h3 className="text-base font-semibold text-[var(--theme-text)]">1. System Disk Selection & Mirror Mode</h3>
          <p className="text-xs text-[var(--theme-text-muted)]">
            The installer scans the SCSI/NVMe bus and displays all discovered physical drives. If multiple drives are present, you are prompted:
          </p>

          <CodeBlock
            title="Debian & Alpine Installer Terminal Prompt"
            language="text"
            code={`Found physical storage disks:
  [1] /dev/sda (Samsung SSD 990 PRO 2TB - 2000 GB)
  [2] /dev/sdb (Samsung SSD 990 PRO 2TB - 2000 GB)

Select system installation target:
  (1) Single Disk: Install Axonwall on /dev/sda
  (2) Multi-Disk Mirror: Configure mdadm RAID-1 across /dev/sda and /dev/sdb

Enter choice [1-2] (default: 1): 2`}
          />

          <h3 className="text-base font-semibold text-[var(--theme-text)] pt-2">2. A/B Dual-Root Partition Sizing</h3>
          <p className="text-xs text-[var(--theme-text-muted)]">
            Choose the firmware slot size for the A/B root filesystems (Standard: 16 GB, Compact: 8 GB, Expanded: 32 GB, or Custom).
          </p>

          <h3 className="text-base font-semibold text-[var(--theme-text)] pt-2">3. Dedicated ZFS Storage Partition Allocation</h3>
          <p className="text-xs text-[var(--theme-text-muted)]">
            Specify how much space on the system drive(s) to allocate for OpenZFS NAS pools:
          </p>

          <CodeBlock
            title="ZFS Storage Partition Prompt"
            language="text"
            code={`Configure dedicated ZFS storage partition on system disk(s)?
  - Enter '0' to skip dedicated ZFS partition on system disk
  - Enter size in GB (e.g. '500') to reserve a fixed slice
  - Enter '-1' to allocate all remaining disk space for ZFS storage

ZFS Partition Size (GB, 0 to skip, -1 for all remaining) [default: 0]: -1

Select ZFS Storage Pool Topology:
  (1) stripe  - Single VDEV / maximum capacity, no parity
  (2) mirror  - 2-way mirror (RAID-1) across disk partitions
  (3) raidz1  - RAID-Z1 (Single parity, requires 3+ disks)
  (4) raidz2  - RAID-Z2 (Dual parity, requires 4+ disks)
  (5) raidz3  - RAID-Z3 (Triple parity, requires 5+ disks)
  (6) draid1  - Distributed Spare RAID-1
  (7) draid2  - Distributed Spare RAID-2

Enter ZFS topology [1-7] (default: 2): 2
Enter ZFS pool name [default: tank]: tank`}
          />

          <Callout type="tip" title="Automatic First-Boot Provisioning">
            When installation completes, the installer writes <code className="text-[var(--theme-accent-hover)] font-mono">/var/lib/axonwall/install-zfs.json</code>. On first boot, the privileged Go daemon (<code className="text-[var(--theme-accent-hover)] font-mono">axonwalld</code>) automatically executes <code className="text-[var(--theme-accent-hover)] font-mono">zpool create</code> with optimal ashift=12, LZ4 compression, POSIX ACLs, and mounts <code className="text-[var(--theme-accent-hover)] font-mono">/mnt/tank</code> with zero manual CLI intervention.
          </Callout>
        </div>
      </section>

      {/* Disk Partition Table Layout */}
      <section className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-[var(--theme-accent-hover)]" /> GPT Partition Structure (Single vs. Mirrored A/B)
        </h2>

        <CodeBlock
          title="Physical Disk Partition Layout (GPT) - A/B Dual-Root Mode"
          language="text"
          code={`Drive /dev/sda (and /dev/sdb if RAID-1):
+-------------------------------------------------------------------------------+
| Part | Label         | Size    | Filesystem     | Purpose                     |
+-------------------------------------------------------------------------------+
| p1   | EFI System    | 512 MB  | FAT32 (vfat)   | Cloned UEFI ESP + GRUB      |
| p2   | axon_root_a   | 16 GB   | ext4 (or md0)  | Firmware Slot A (Active)    |
| p3   | axon_root_b   | 16 GB   | ext4 (or md1)  | Firmware Slot B (Standby)   |
| p4   | axon_swap     | 4 GB    | swap (or md2)  | Linux Kernel Swap           |
| p5   | axon_data     | 32 GB   | ext4 (or md3)  | Persistent /var/lib/axonwall|
| p6   | axon_zfs_1    | Rest    | ZFS Member     | OpenZFS Storage Pool (tank) |
+-------------------------------------------------------------------------------+`}
        />
      </section>

      {/* ZFSBootMenu (Root-on-ZFS) Mode */}
      <section id="zbm-boot-environments" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <RefreshCw className="w-6 h-6 text-[var(--theme-accent-hover)]" /> ZFSBootMenu Root-on-ZFS Mode (v3.1.0)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          As an alternative to traditional ext4 A/B dual-root slots, Axonwall provides native{' '}
          <strong className="text-[var(--theme-text)]">ZFSBootMenu v3.1.0 (ZBM)</strong> support (<code className="text-[var(--theme-accent-hover)] font-mono">installMode: "zbm"</code>). 
          Under ZBM, the entire operating system boots directly from an OpenZFS root pool (<code className="text-[var(--theme-text)] font-mono">zroot</code>) with native support for any zpool topology (<code className="text-[var(--theme-text)]">stripe</code>, <code className="text-[var(--theme-text)]">mirror</code>, <code className="text-[var(--theme-text)]">raidz1/2/3</code>, <code className="text-[var(--theme-text)]">draid1/2/3</code>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center gap-2 font-bold text-[var(--theme-text)] text-base">
              <CheckCircle2 className="w-5 h-5 text-[var(--theme-accent-hover)]" />
              <span>Native Boot Environments (BEs)</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              System root datasets reside in <code className="text-[var(--theme-text)] font-mono">zroot/ROOT/&lt;be_name&gt;</code>. OTA firmware updates snapshot the active BE (e.g. <code className="text-[var(--theme-text)] font-mono">zroot/ROOT/axonwall-0.12.4@pre-update-{RELEASE_TAG}</code>) and clone it instantaneously with zero wasted disk space into a new target BE (<code className="text-[var(--theme-text)] font-mono">zroot/ROOT/axonwall-{RELEASE_VERSION}</code>).
            </p>
            <ul className="text-xs text-[var(--theme-text)] list-disc list-inside space-y-1">
              <li>Instantaneous atomic updates and rollbacks via <code className="font-mono text-[var(--theme-accent-hover)]">axonwallctl zbm</code></li>
              <li>Multiple historical Boot Environments retained simultaneously</li>
              <li>Non-root data isolated in <code className="text-[var(--theme-text)] font-mono">zroot/data</code></li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center gap-2 font-bold text-[var(--theme-text)] text-base">
              <ShieldAlert className="w-5 h-5 text-[var(--theme-accent-hover)]" />
              <span>Autonomous Pre-Boot Watchdog</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              ZFSBootMenu hooks execute before the Linux kernel is loaded. Hook <code className="text-[var(--theme-text)] font-mono">20-axonwall-watchdog.sh</code> inspects <code className="text-[var(--theme-text)] font-mono">org.axonwall:bootcount</code> and <code className="text-[var(--theme-text)] font-mono">org.axonwall:bootlimit=3</code>.
            </p>
            <ul className="text-xs text-[var(--theme-text)] list-disc list-inside space-y-1">
              <li>Reverts <code className="text-[var(--theme-text)] font-mono">bootfs</code> to <code className="text-[var(--theme-text)] font-mono">org.axonwall:fallback_be</code> on 3 failures</li>
              <li>Autonomous promotion (<code className="text-[var(--theme-text)] font-mono">zfs promote</code>) upon verified daemon quorum</li>
              <li>Full Web Console UI under <strong>System &gt; Updates</strong> and TUI tab <code className="font-mono text-[var(--theme-accent-hover)]">[u] ZBM/Boot</code></li>
            </ul>
          </div>
        </div>

        <CodeBlock
          title="Physical Disk Partition Layout (GPT) - ZFSBootMenu Mode"
          language="text"
          code={`Physical Disks (Single, Mirror, RAID-Z, or dRAID pool):
+-------------------------------------------------------------------------------+
| Part | Label         | Size    | Filesystem     | Purpose                     |
+-------------------------------------------------------------------------------+
| p1   | EFI System    | 1024 MB | FAT32 (vfat)   | UEFI ESP: EFI/ZBM/VMLINUZ.EFI|
| p2   | axon_swap     | 4 GB    | swap           | Linux Kernel Swap (Optional)|
| p3   | axon_zbm_root | Rest    | OpenZFS VDEV   | zroot (Root Pool VDEV member)|
+-------------------------------------------------------------------------------+

Dataset Hierarchy:
zroot
├── ROOT
│   ├── axonwall-0.12.4           (mountpoint=/, org.zfsbootmenu:commandline="...")
│   │   └── @pre-update-${RELEASE_TAG}   (Point-in-time snapshot)
│   └── axonwall-${RELEASE_VERSION}           (mountpoint=/, clone/promoted next-boot BE)
└── data
    └── axonwall                  (mountpoint=/var/lib/axonwall, persistent config & logs)`}
        />

        <CodeBlock
          title="ZFSBootMenu & Cryptographically Signed OTA Update CLI Reference"
          language="bash"
          code={`# List all ZFSBootMenu Boot Environments, active bootfs, and snapshots
axonwallctl zbm list

# Create a point-in-time snapshot, clone into a new BE, and activate for next boot
sudo axonwallctl zbm snapshot axonwall-${RELEASE_VERSION} pre-change
sudo axonwallctl zbm clone axonwall-${RELEASE_VERSION}@pre-change axonwall-canary
sudo axonwallctl zbm activate axonwall-canary

# Fast signed kexec reboot into the newly activated BE (bypasses BIOS/UEFI POST while bumping org.axonwall:bootcount)
axonwallctl kexec-status
sudo axonwallctl reboot --mode kexec

# Prune obsolete Boot Environments or snapshots
sudo axonwallctl zbm delete axonwall-0.12.2
sudo axonwallctl zbm delete-snapshot axonwall-${RELEASE_VERSION}@pre-change

# Stage cryptographically verified OTA firmware update (SHA-256 + OpenSSL .sig
# verified against /etc/axonwall/release-signing.pub before writing standby slot/BE)
sudo axonwallctl update --version 0.13.0
sudo axonwallctl update --version 0.13.0 --slot B
sudo axonwallctl update --btrfs --version 0.13.0  # Btrfs + Snapper pre/post mode
sudo axonwallctl update --apt   # Rolling single-root APT upgrade mode`}
        />

        {/* ZFSBootMenu Visual Theming & Styling */}
        <div className="space-y-4 pt-6 border-t border-[var(--theme-border)]/60">
          <h3 className="text-xl font-bold text-[var(--theme-text)] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[var(--theme-accent-hover)]" /> ZFSBootMenu Visual Theming &amp; Mirrored ESP Sync
          </h3>
          <p className="text-sm text-[var(--theme-text)] leading-relaxed">
            Axonwall provides full visual theming for ZFSBootMenu v3.1.0 across the UEFI GOP graphics splash screen, console typography, and 5 tactical ANSI color palettes—automatically synchronizing the updated UKI across all mirrored EFI System Partitions (<code className="text-[var(--theme-text)] font-mono">/boot/efi</code>, <code className="text-[var(--theme-text)] font-mono">/boot/efi2</code>, etc.).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)] space-y-2">
              <span className="text-xs font-semibold text-[var(--theme-accent-hover)] uppercase tracking-wider">1. Boot Splash Screen</span>
              <p className="text-xs text-[var(--theme-text-muted)]">
                A 24-bit uncompressed Windows BMP (<code className="text-[var(--theme-text)]">640x480</code>) is embedded directly into the Unified Kernel Image (UKI) <code className="text-[var(--theme-text)]">.splash</code> section via <code className="text-[var(--theme-text)]">systemd-stub</code>, rendering seamlessly before kernel initialization.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)] space-y-2">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">2. High-DPI Fonts</span>
              <p className="text-xs text-[var(--theme-text-muted)]">
                On 4K and Retina consoles, small text is enlarged using <code className="text-[var(--theme-text)]">rd.vconsole.font=ter-132b</code> (32px bold Terminus) with automatic fallback (<code className="text-[var(--theme-text)]">zbm.autosize=1</code>).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--theme-card)]/80 border border-[var(--theme-border)] space-y-2">
              <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">3. 5 Tactical ANSI Palettes</span>
              <p className="text-xs text-[var(--theme-text-muted)]">
                Early pre-boot hooks (<code className="text-[var(--theme-text)]">15-axonwall-theme.sh</code>) program hardware VGA registers with five built-in palettes: <code className="text-[var(--theme-accent-hover)]">cyber-cyan</code>, <code className="text-[var(--theme-accent-hover)]">emerald-ops</code>, <code className="text-[var(--theme-accent-hover)]">amber-tactical</code>, <code className="text-[var(--theme-accent-hover)]">crimson-soc</code>, and <code className="text-[var(--theme-accent-hover)]">mono-stealth</code>.
              </p>
            </div>
          </div>

          <CodeBlock
            title="Managing ZFSBootMenu Theme & Mirrored ESP Sync with axonwall-zbm-theme"
            language="bash"
            code={`# Check current theme, embedded UKI splash section, mirrored ESPs, and active font
axonwall-zbm-theme status

# Set font for 4K / High-DPI displays (ter-132b, ter-v32b, ter-v28b, ter-v24b, or default)
sudo axonwall-zbm-theme set-font ter-132b

# Switch 16-color ANSI console palette (cyber-cyan, emerald-ops, amber-tactical, crimson-soc, mono-stealth)
sudo axonwall-zbm-theme set-palette emerald-ops

# Install custom splash graphic (automatically converts PNG/JPG to uncompressed BMP)
sudo axonwall-zbm-theme set-splash /root/custom-brand.png

# Re-embed UKI .splash section and sync EFI/ZBM/VMLINUZ.EFI across all mirrored ESP partitions
sudo axonwall-zbm-theme apply`}
          />
        </div>
      </section>

      {/* Btrfs + Snapper Mode */}
      <section id="btrfs-snapper" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-cyan-400" /> Btrfs + Snapper Root Mode (<code className="font-mono text-cyan-300">installMode: "btrfs"</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          For systems seeking a lightweight, in-kernel Copy-on-Write alternative to ZFSBootMenu—without external DKMS modules—select{' '}
          <strong className="text-[var(--theme-text)]">Btrfs + Snapper Root</strong> (<code className="text-cyan-300 font-mono">installMode: "btrfs"</code>). Single-disk targets use standard Btrfs with DUP metadata and <code className="text-[var(--theme-text)] font-mono">compress=zstd:1</code>, while multi-disk system targets automatically provision native{' '}
          <strong className="text-[var(--theme-text)]">Btrfs RAID-1</strong> (<code className="text-[var(--theme-text)] font-mono">-d raid1 -m raid1</code>) across system drives.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center gap-2 font-bold text-[var(--theme-text)] text-base">
              <CheckCircle2 className="w-5 h-5 text-cyan-400" />
              <span>Flat Subvolume Isolation</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              The active OS root resides on subvolume <code className="text-[var(--theme-text)] font-mono">@</code>, while snapshots, logs, and persistent appliance state live on sibling subvolumes so rolling back the OS never erases audit logs, snapshots, or configuration:
            </p>
            <ul className="text-xs text-[var(--theme-text)] list-disc list-inside space-y-1">
              <li><code className="font-mono text-cyan-300">@</code> &rarr; <code className="font-mono">/</code> (Root filesystem)</li>
              <li><code className="font-mono text-cyan-300">@snapshots</code> &rarr; <code className="font-mono">/.snapshots</code> (Snapper timelines &amp; pre/post pairs)</li>
              <li><code className="font-mono text-cyan-300">@var_log</code> &rarr; <code className="font-mono">/var/log</code> (Audit &amp; syslog persistence)</li>
              <li><code className="font-mono text-cyan-300">@var_lib_axonwall</code> &rarr; <code className="font-mono">/var/lib/axonwall</code> (or LUKS2 <code className="font-mono">axon_data</code>)</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
            <div className="flex items-center gap-2 font-bold text-[var(--theme-text)] text-base">
              <ShieldAlert className="w-5 h-5 text-cyan-400" />
              <span>Pre/Post Updates &amp; GRUB Rollback</span>
            </div>
            <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
              Every firmware update (<code className="text-[var(--theme-text)] font-mono">axonwall-update --btrfs</code>) and Kernel Studio installation automatically takes a pre-change Snapper snapshot, applies the change onto <code className="text-[var(--theme-text)] font-mono">@</code>, takes a paired post snapshot, and regenerates <code className="text-[var(--theme-text)] font-mono">/boot/grub/btrfs-snapshots.cfg</code>.
            </p>
            <ul className="text-xs text-[var(--theme-text)] list-disc list-inside space-y-1">
              <li>Boot any historical read-only snapshot from GRUB submenu <strong>Axonwall Btrfs Snapshots</strong></li>
              <li>Atomic subvolume promotion via Web UI, <code className="font-mono text-cyan-300">axonwall-tui</code>, or <code className="font-mono text-cyan-300">axonwall-btrfs-grub rollback &lt;id&gt;</code></li>
              <li>Optional dedicated extra disks still provision OpenZFS pool <code className="font-mono text-[var(--theme-text)]">tank</code></li>
            </ul>
          </div>
        </div>

        <CodeBlock
          title="Btrfs + Snapper Partition Layout & Atomic Rollback CLI"
          language="bash"
          code={`# GPT Partition Layout (Single or Dual-Disk Native Btrfs RAID-1):
#   p1: 1MiB-4MiB    bios_grub   (Legacy BIOS GRUB support)
#   p2: 4MiB-516MiB  AXON_EFI    (512 MiB FAT32 ESP, mirrored across system disks)
#   p3: [optional]   axon_data   (4096 MiB LUKS2 AES-XTS-512 when encryption enabled)
#   pN: remaining    axon_btrfs  (Single Btrfs volume or native RAID-1 mirror)

# Create manual checkpoint, refresh GRUB menu, or atomically roll back to Snapshot #1
sudo snapper -c root create --description "Pre-maintenance checkpoint"
sudo axonwall-btrfs-grub sync
sudo axonwall-btrfs-grub rollback 1`}
        />
      </section>

      {/* Minimal Reduced-Attack-Surface Edition */}
      <section id="minimal-edition" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Lock className="w-6 h-6 text-amber-400" /> Minimal Reduced-Attack-Surface Edition (<code className="font-mono text-amber-300">minimal</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          When a zero-role baseline matters most, select the <strong className="text-[var(--theme-text)]">Minimal Edition</strong> (<code className="text-amber-300 font-mono">minimal</code>) in the GRUB2/ISOLINUX boot menu, <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-console --install</code> wizard, Debian d-i preseed (<code className="text-[var(--theme-text)] font-mono">preseed-minimal.cfg</code>), Cloud-Init (<code className="text-[var(--theme-text)] font-mono">edition: minimal</code> + optional <code className="text-[var(--theme-text)] font-mono">starter_packs</code> for standard NGFW deploys), or install <code className="text-[var(--theme-text)] font-mono">axonwall-minimal_{RELEASE_VERSION}_amd64.deb</code> directly. All 5 Core Roles (including <code className="font-mono">core-firewall</code>) and OpenLDAP/SSSD start disabled so operators compose capabilities strictly on demand. On Standard <code className="font-mono text-[var(--theme-accent-hover)]">axonwall</code> installs, press <code className="font-mono text-[var(--theme-text)]">[P]</code> in <code className="font-mono text-[var(--theme-text)]">axonwall-console --install</code> (or pass <code className="font-mono text-[var(--theme-text)]">INSTALL_STARTER_PACKS</code> in unattended preseeds) to queue any of the 4 Curated Starter Packs (<code className="font-mono">enterprise-ngfw</code>, <code className="font-mono">remote-access-vpn</code>, <code className="font-mono">operator-diagnostics</code>, <code className="font-mono">ai-observability</code>) into <code className="font-mono text-[var(--theme-text)]">/etc/axonwall/starter-packs.seed</code> for automatic first-boot provisioning.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-amber-500/30 space-y-2">
            <div className="font-bold text-amber-300 text-sm">Stripped Zero-Role Baseline &amp; Hardened Defaults</div>
            <ul className="space-y-1.5 text-[var(--theme-text)] list-disc list-inside">
              <li>Boots cleanly with zero enabled Core Roles or Extension Plugins; optional packages and workstation extras remain uninstalled</li>
              <li>OpenLDAP/SSSD, IDS/IPS, FRR, DHCP, DNS, OpenZFS NAS, and KVM/LXC stay stripped until explicitly opted in</li>
              <li>Safely defaults local RBAC &amp; Cloud-Init users to <code className="font-mono text-[var(--theme-text)]">/bin/bash</code> whenever <code className="font-mono text-[var(--theme-text)]">/usr/bin/zsh</code> is absent</li>
              <li>Dedicated updater track via <code className="font-mono text-[var(--theme-text)]">/etc/axonwall/edition</code> plus first-boot <code className="font-mono text-[var(--theme-text)]">/etc/axonwall/starter-packs.seed</code> support on <code className="font-mono text-[var(--theme-text)]">axonwall</code> installs</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-accent-hover)] text-sm">On-Demand Role &amp; Plugin Provisioning</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Whenever you later need Kubernetes (<code className="font-mono text-[var(--theme-text)]">core-k3s</code>), OpenZFS NAS (<code className="font-mono text-[var(--theme-text)]">core-nas</code>), workstation shells (<code className="font-mono text-[var(--theme-text)]">cli-workstation</code>), or GNU Emacs/Rosenpass, enable or install them on demand from <strong>System &rarr; Plugins</strong> (<code className="font-mono text-[var(--theme-accent-hover)]">/system/plugins</code>), <code className="font-mono text-[var(--theme-accent-hover)]">/v1/system/plugins/action</code>, or <code className="font-mono text-[var(--theme-accent-hover)]">axonwallctl plugin install &lt;id&gt;</code>. Plugins with SHA-256-verified bundled binaries self-stage into isolated <code className="font-mono text-[var(--theme-text)]">bin/</code> trees automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Barebones K3s + Storage Edition */}
      <section id="k3s-storage-edition" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-cyan-400" /> Barebones K3s + OpenZFS/OpenEBS Storage Host (<code className="font-mono text-cyan-300">k3s-storage</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Dedicated compute and storage nodes do not need NGFW, Suricata IDS, or Samba/NFS appliances enabled. Both the Debian 13 and Alpine Linux ISOs expose the{' '}
          <code className="text-cyan-300 font-mono">k3s-storage</code> profile directly in UEFI GRUB / BIOS ISOLINUX boot menus as well as Step 1 of <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-console --install</code>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-cyan-500/30 space-y-2">
            <div className="font-bold text-cyan-300 text-sm">What Gets Provisioned</div>
            <ul className="space-y-1.5 text-[var(--theme-text)] list-disc list-inside">
              <li><code className="font-mono text-[var(--theme-text)]">core-k3s</code> &amp; <code className="font-mono text-[var(--theme-text)]">core-nas</code> enabled cleanly in host mode (<code className="font-mono">core-firewall=false</code>)</li>
              <li>Pre-staged OpenZFS ZFS-LocalPV CSI operator (<code className="font-mono">/var/lib/rancher/k3s/server/manifests/zfs-operator.yaml</code>) backed by your selected RAID pool</li>
              <li>First-boot reconcilers (<code className="font-mono">axonwall-k3s-firstboot</code>, <code className="font-mono">axonwall-k3s-verify</code>, <code className="font-mono">axonwall-k3s-status</code>) plus hardened minimal host <code className="font-mono">nftables.conf</code> &amp; sysctl tuning</li>
              <li>Alpine Linux OpenRC parity via <code className="font-mono">axonwall-firstboot-alpine</code> + <code className="font-mono">k3s</code> / <code className="font-mono">k3s-agent</code> init scripts</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="font-bold text-[var(--theme-accent-hover)] text-sm">Server Control-Plane or Worker Agent Join</div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              During installation (or via unattended <code className="font-mono text-[var(--theme-text)]">k3sStorage.role</code> in YAML / Cloud-Init), designate the host as either an initial control-plane <code className="font-mono text-[var(--theme-text)]">server</code> node or a <code className="font-mono text-[var(--theme-text)]">agent</code> storage worker joining an existing cluster URL with a pre-shared join token. Pair with{' '}
              <Link href="/docs/custom-kernel" className="text-indigo-400 underline">Custom Hardened Kernels</Link> to lock down ZFS + K3s host kernels further.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
