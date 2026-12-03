'use client';

import React, { useState, useRef } from 'react';
import { Settings, RefreshCw, Building2, HardDrive, ShieldCheck, CheckCircle2, Download, GitBranch, Cpu } from 'lucide-react';
import { RELEASE_TAG } from '@/lib/release';

export function SystemView() {
  const [activeTab, setActiveTab] = useState<'ab' | 'git' | 'sso' | 'backup' | 'kernel'>('ab');
  const [kernelTrack, setKernelTrack] = useState<'universal' | 'stripped'>('stripped');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const SYSTEM_TABS = ['ab', 'git', 'sso', 'backup', 'kernel'] as const;
  const systemTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleSystemTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % SYSTEM_TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + SYSTEM_TABS.length) % SYSTEM_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = SYSTEM_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActiveTab(SYSTEM_TABS[next]);
    systemTabRefs.current[next]?.focus();
  };

  const handleDownloadBackup = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
          <Settings className="w-6 h-6 text-[var(--theme-accent)]" />
          <span>System, A/B Boot, Etckeeper Git &amp; Enterprise SSO</span>
        </h1>
        <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
          ZFSBootMenu v3.1.0 &amp; A/B dual-root upgrades, Etckeeper `/etc` Git revision tracking, OpenLDAP + OIDC SSO, and snapshots.
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="System sections"
        className="flex border-b border-[var(--theme-border)] space-x-6 text-xs font-semibold overflow-x-auto"
      >
        {(
          [
            { key: 'ab', label: 'A/B Dual-Root & ZFSBootMenu', Icon: RefreshCw },
            { key: 'git', label: 'Etckeeper `/etc` Git History', Icon: GitBranch },
            { key: 'sso', label: 'Unified OpenLDAP + OIDC SSO', Icon: Building2 },
            { key: 'backup', label: 'Backup & Snapshots', Icon: HardDrive },
            { key: 'kernel', label: 'Custom Kernel Studio', Icon: Cpu },
          ] as const
        ).map(({ key, label, Icon }, i) => (
          <button
            key={key}
            ref={(el) => {
              systemTabRefs.current[i] = el;
            }}
            role="tab"
            id={`system-tab-${key}`}
            aria-selected={activeTab === key}
            aria-controls={`system-panel-${key}`}
            tabIndex={activeTab === key ? 0 : -1}
            onClick={() => setActiveTab(key)}
            onKeyDown={(e) => handleSystemTabKeyDown(e, i)}
            className={`pb-3 flex items-center gap-2 transition-colors border-b-2 whitespace-nowrap ${
              activeTab === key
                ? 'border-[var(--theme-accent)] text-[var(--theme-accent)]'
                : 'border-transparent text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
            } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: A/B DUAL-ROOT */}
      {activeTab === 'ab' && (
        <div role="tabpanel" id="system-panel-ab" aria-labelledby="system-tab-ab" tabIndex={0} className="space-y-6">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)]">
            <h3 className="font-semibold text-sm text-[var(--theme-text)]">Unbrickable Dual-Root Operating Architecture</h3>
            <p className="text-xs text-[var(--theme-text-muted)] mt-1">
              Axonwall maintains two identical immutable operating system slots. System updates write to the standby slot in the background. On reboot, GRUB and the hardware watchdog boot the new slot and automatically roll back if health checks do not pass.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Slot A */}
            <div className="p-5 rounded-xl bg-[var(--theme-card)] border-2 border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[var(--theme-accent)] text-[var(--theme-bg)] font-bold text-[10px] uppercase tracking-wider px-3 py-0.5 rounded-bl-lg">
                Active Slot
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[var(--theme-accent)]" />
                <h4 className="font-bold text-base text-[var(--theme-text)]">Slot A: axon_root_a</h4>
              </div>
              <div className="space-y-1 text-xs font-mono text-[var(--theme-text)]">
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">Partition:</span>
                  <span>/dev/nvme0n1p2 (8.0 GB ext4)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">OS Version:</span>
                  <span className="text-[var(--theme-accent)]">Axonwall {RELEASE_TAG} (Stable)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">Kernel / Boot:</span>
                  <span>Linux 6.12.10-amd64 • ZFSBootMenu v3.1.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">Watchdog Status:</span>
                  <span className="text-[var(--theme-accent)]">Validated (Healthy Boot)</span>
                </div>
              </div>
            </div>

            {/* Slot B */}
            <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[var(--theme-card)] text-[var(--theme-text-muted)] font-bold text-[10px] uppercase tracking-wider px-3 py-0.5 rounded-bl-lg">
                Standby Slot
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-[var(--theme-text-muted)]" />
                <h4 className="font-bold text-base text-[var(--theme-text)]">Slot B: axon_root_b</h4>
              </div>
              <div className="space-y-1 text-xs font-mono text-[var(--theme-text)]">
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">Partition:</span>
                  <span>/dev/nvme0n1p3 (8.0 GB ext4)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">OS Version:</span>
                  <span className="text-[var(--theme-text-muted)]">Ready for OTA Updates</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">State:</span>
                  <span className="text-[var(--theme-text-muted)]">Inactive (Standby)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-text-muted)]">Last Rollback Image:</span>
                  <span>Axonwall v0.12.4</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] text-xs font-mono text-[var(--theme-text-muted)] flex items-center justify-between">
            <span>Persistent Data Volume: <strong>/dev/nvme0n1p4 (/var/lib/axonwall)</strong></span>
            <span className="text-[var(--theme-accent)]">48.2 GB free / 64 GB</span>
          </div>
        </div>
      )}

      {/* TAB 2: ETCKEEPER GIT HISTORY */}
      {activeTab === 'git' && (
        <div role="tabpanel" id="system-panel-git" aria-labelledby="system-tab-git" tabIndex={0} className="space-y-6">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-semibold text-sm text-[var(--theme-text)]">Etckeeper `/etc` Git Revision Audit (`system-etckeeper`)</h3>
              <p className="text-xs text-[var(--theme-text-muted)] mt-0.5">
                Every committed `/etc/axonwall/*.yaml` reconciliation, APT transaction, and RBAC update is versioned automatically in local Git.
              </p>
            </div>
            <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
              HEAD: 9f41c8e (Clean)
            </span>
          </div>

          <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden text-xs font-mono">
            <div className="divide-y divide-[var(--theme-border)]">
              {[
                {
                  sha: '9f41c8e',
                  msg: 'axonwalld: confirm firewall.yaml rule-07 OPT1 outbound policy',
                  author: 'admin@axonwall-core',
                  when: '12 mins ago',
                },
                {
                  sha: '4b18a02',
                  msg: 'bpf-lsm: pin axonwall_lsm CVE-2026-31431 AF_ALG socket_bind guard',
                  author: 'systemd-boot',
                  when: '2 hours ago',
                },
                {
                  sha: 'e720d19',
                  msg: 'rosenpass: rotate Classic McEliece + ML-KEM-512 peer manifest',
                  author: 'axonwalld',
                  when: '1 day ago',
                },
              ].map((c) => (
                <div key={c.sha} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)]">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] font-bold">
                      {c.sha}
                    </span>
                    <span className="text-[var(--theme-text)]">{c.msg}</span>
                  </div>
                  <div className="text-[var(--theme-text-muted)] text-[11px]">
                    {c.author} • {c.when}
                  </div>
                </div>
              ))}
            </div>
            <pre className="p-4 bg-[var(--theme-bg)] border-t border-[var(--theme-border)] text-[11px] leading-relaxed text-[var(--theme-text)] overflow-x-auto">{`diff --git a/axonwall/firewall.yaml b/axonwall/firewall.yaml
index 3a118c0..9f41c8e 100644
--- a/axonwall/firewall.yaml
+++ b/axonwall/firewall.yaml
@@ -42,4 +42,9 @@ rules:
+  - id: rule-07
+    action: pass
+    interface: opt1
+    destination: any
+    description: Allow OPT1 Attached Subnet Outbound to Internet`}</pre>
          </div>
        </div>
      )}

      {/* TAB 2: ENTERPRISE SSO */}
      {activeTab === 'sso' && (
        <div role="tabpanel" id="system-panel-sso" aria-labelledby="system-tab-sso" tabIndex={0} className="space-y-6">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm text-[var(--theme-text)]">OpenID Connect (OIDC) Identity Provider</h3>
                <p className="text-xs text-[var(--theme-text-muted)]">Configured for corporate single sign-on via Microsoft Entra ID</p>
              </div>
              <span className="text-xs font-mono text-[var(--theme-accent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] px-2.5 py-1 rounded-md border border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]">
                SSO Enabled
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 bg-[var(--theme-bg)] rounded-lg border border-[var(--theme-border)]">
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Issuer URL:</span>
                <span className="text-[var(--theme-text)]">https://login.microsoftonline.com/72f988bf.../v2.0</span>
              </div>
              <div className="p-3 bg-[var(--theme-bg)] rounded-lg border border-[var(--theme-border)]">
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Client ID:</span>
                <span className="text-[var(--theme-text)]">axonwall-firewall-console-app-id</span>
              </div>
              <div className="p-3 bg-[var(--theme-bg)] rounded-lg border border-[var(--theme-border)] sm:col-span-2">
                <span className="text-[var(--theme-text-muted)] text-[10px] block">Redirect / Callback URI (Port 2966):</span>
                <span className="text-[var(--theme-accent)] font-bold">https://firewall.corp.local:2966/api/auth/callback/oidc</span>
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-semibold text-[var(--theme-text)] mb-2">Role Mappings (IdP Security Groups to RBAC):</h4>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="p-2.5 bg-[var(--theme-bg)] rounded border border-[var(--theme-border)] flex justify-between">
                  <span className="text-[var(--theme-text)]">Entra-FirewallAdmins</span>
                  <span className="text-[var(--theme-accent)] font-bold">Role: admin (Full Read/Write)</span>
                </div>
                <div className="p-2.5 bg-[var(--theme-bg)] rounded border border-[var(--theme-border)] flex justify-between">
                  <span className="text-[var(--theme-text)]">Entra-SecurityOperations</span>
                  <span className="text-cyan-400 font-bold">Role: operator (Diagnostics & Rules)</span>
                </div>
                <div className="p-2.5 bg-[var(--theme-bg)] rounded border border-[var(--theme-border)] flex justify-between">
                  <span className="text-[var(--theme-text)]">Entra-ComplianceAuditors</span>
                  <span className="text-[var(--theme-text-muted)] font-bold">Role: readonly (Audit Logs Only)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BACKUP */}
      {activeTab === 'backup' && (
        <div role="tabpanel" id="system-panel-backup" aria-labelledby="system-tab-backup" tabIndex={0} className="space-y-6">
          <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
            <h3 className="font-semibold text-sm text-[var(--theme-text)]">Appliance Configuration Snapshot</h3>
            <p className="text-xs text-[var(--theme-text-muted)]">
              Download an encrypted JSON bundle containing all nftables rules, aliases, WireGuard keypairs, and system settings:
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handleDownloadBackup}
                className="px-4 py-2 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                <Download className="w-4 h-4" />
                <span>Export Configuration (JSON)</span>
              </button>
            </div>

            {downloadSuccess && (
              <div
                role="status"
                className="p-3 bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] rounded-lg text-xs font-mono text-[var(--theme-accent)] flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--theme-accent)]" />
                <span>Configuration bundle generated: <strong>axonwall-backup-2026-11-10.json</strong></span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CUSTOM KERNEL STUDIO */}
      {activeTab === 'kernel' && (
        <div role="tabpanel" id="system-panel-kernel" aria-labelledby="system-tab-kernel" tabIndex={0} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setKernelTrack('universal')}
              aria-pressed={kernelTrack === 'universal'}
              className={`p-5 rounded-xl border text-left transition ${
                kernelTrack === 'universal'
                  ? 'bg-[color-mix(in_srgb,var(--theme-accent)_15%,var(--theme-bg))] border-[color-mix(in_srgb,var(--theme-accent)_50%,transparent)]'
                  : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-border)]'
              } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[var(--theme-text)] text-sm">Track 1: Universal Hardened Kernel</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)]">
                  Debian + KSPP
                </span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] mt-2">
                Ships broad hardware module compatibility (NVMe, HBA, VirtIO, NICs) layered with KSPP hardening,
                5-Hook BPF-LSM, K3s cgroups v2, OpenZFS SPL, and nftables LPM XDP.
              </p>
            </button>

            <button
              onClick={() => setKernelTrack('stripped')}
              aria-pressed={kernelTrack === 'stripped'}
              className={`p-5 rounded-xl border text-left transition ${
                kernelTrack === 'stripped'
                  ? 'bg-sky-950/30 border-sky-500/50'
                  : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-border)]'
              } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[var(--theme-text)] text-sm">Track 2: Hardware-Stripped localmodconfig</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                  ~78% Fewer Modules
                </span>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] mt-2">
                Detects host CPU microarchitecture, PCIe NICs/NVMe, IOMMU, and TPM 2.0 via sysfs, building a tailored
                <code className="text-[var(--theme-text)] mx-1">.deb</code> that strips unused drivers while locking mandatory runtime bits.
              </p>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm text-[var(--theme-text)]">Detected Hardware Inventory (Demo Node)</h4>
                <span className="text-[11px] font-mono text-[var(--theme-accent)]">x86_64 • znver4</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-[var(--theme-text)]">
                <div className="flex justify-between p-2 rounded bg-[var(--theme-bg)] border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)]">CPU / IOMMU / TPM:</span>
                  <span>AMD EPYC 4564P • AMD-Vi + TPM 2.0</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-[var(--theme-bg)] border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)]">NIC Drivers:</span>
                  <span>ixgbe (2x 10GbE SFP+), igc (2x 2.5GbE)</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-[var(--theme-bg)] border border-[var(--theme-border)]">
                  <span className="text-[var(--theme-text-muted)]">Storage / FS:</span>
                  <span>nvme, zfs, overlay, wireguard, cls_bpf</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm text-[var(--theme-text)]">24-Check Kernel Security &amp; Feature Audit</h4>
                <span className="text-xs font-mono font-bold text-[var(--theme-accent)]">Score: 96 / 100</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 rounded bg-[var(--theme-bg)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)]">
                  ✓ CONFIG_SECURITY_LOCKDOWN_LSM
                </div>
                <div className="p-2 rounded bg-[var(--theme-bg)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)]">
                  ✓ CONFIG_BPF_LSM + BPF_JIT
                </div>
                <div className="p-2 rounded bg-[var(--theme-bg)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)]">
                  ✓ CONFIG_CGROUPS + USER_NS
                </div>
                <div className="p-2 rounded bg-[var(--theme-bg)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)]">
                  ✓ CONFIG_NF_TABLES + VETH
                </div>
              </div>
              <div className="text-[11px] font-mono text-[var(--theme-text-muted)] pt-1">
                Active Profile: <span className="text-[var(--theme-text)]">{kernelTrack === 'universal' ? 'universal-kspp (make bindeb-pkg)' : 'stripped-host-localmod (znver4 + KSPP)'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
