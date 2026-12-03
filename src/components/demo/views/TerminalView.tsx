'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Trash2, HelpCircle } from 'lucide-react';
import { RELEASE_TAG } from '@/lib/release';

interface HistoryItem {
  command: string;
  output: string;
}

export function TerminalView() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'cat /etc/issue',
      output: `================================================================================
Axonwall ${RELEASE_TAG} Appliance (Debian 13 Trixie)
Web Console: https://192.168.100.1:2966
Appliance Console: Login with administrator credentials
================================================================================`,
    },
    {
      command: 'axonwall status',
      output: `[Axonwall System Report — ${RELEASE_TAG}]
Appliance Hostname : axonwall-core
OS Release         : Axonwall ${RELEASE_TAG} • Debian 13 (Trixie) Linux 6.12.10-amd64
Web Management     : Listening on https://0.0.0.0:2966 [TLS 1.3]
Data Plane Engine  : nftables 1.1.2 + XDP Fastpath + CO-RE BPF-LSM Guard
Active Conntrack   : 2,419 / 2,000,000 states (0.12%)
WireGuard Peers    : 3 connected (wg0 • Rosenpass McEliece + ML-KEM-512)
Satellite Fleet    : 4 micro-edge nodes synchronized (v24)`,
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    let out = '';
    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();

    switch (cmd) {
      case 'help':
      case '?':
        out = `Available Appliance Shell Commands:
  nft list ruleset          - Dump active Linux kernel nftables ruleset
  axonwallctl status        - Display core system, HA, and Commit-Confirm health
  axonwall-config           - Launch 14-domain Neovim Super Configurator TUI
  axonwall-tui              - Launch 11-tab interactive terminal dashboard & NastyMap
  axonwall-hunt-rootkits    - Run 8-engine Malware Suite + 5-hook CO-RE BPF-LSM audit
  axonwallctl ebpf overview - Inspect Dual-Stack VLAN XDP, BPF-LSM & BPF_TOKEN mounts
  axonwallctl netflow       - Query IPFIX/NetFlow/sFlow telemetry, 95th-pct reports & fleet
  axonwallctl harvester     - Inspect Blackbox Threat-LLM Harvester (status, episodes, export, ship)
  axonwallctl kubeconfig    - Export non-root HA K3s credentials to ~/.kube/config
  axonwallctl mcp status    - Inspect 16-scope / 25-tool MCP AI kill-switch & leases
  ip addr                   - List network interfaces and assigned IP subnets
  cat /etc/issue            - Display system issue banner
  uname -a                  - Print Linux kernel architecture and version
  ping <host>               - Send ICMP echo requests
  uptime                    - Display appliance uptime and load averages
  clear                     - Clear terminal display buffer`;
        break;

      case 'axonwall-config':
        out = `[Axonwall Neovim Super Configurator ${RELEASE_TAG}]
Loaded 14 Declarative YAML Domains (/etc/axonwall/*.yaml):
  [1] system.yaml          [6]  vpn.yaml             [11] virt.yaml
  [2] interfaces.yaml      [7]  security.yaml        [12] vigilante.yaml
  [3] firewall.yaml        [8]  ha.yaml              [13] topology.yaml
  [4] routing.yaml         [9]  storage.yaml         [14] netflow.yaml
  [5] services.yaml        [10] k3s.yaml
Keymaps: <Tab> Switch Pane | <C-d> Live Diff | <C-s> Validate & Save | :AxonApply Commit-Confirm (120s)`;
        break;

      case 'axonwall-tui':
        out = `[Axonwall Interactive TUI Dashboard — ${RELEASE_TAG}]
Tabs: [1] Dashboard [2] Interfaces [3] Firewall [4] Routing [5] Services & PQ
      [6] Storage [7] Compute & SOC [8] Plugins [9] NastyMap [u] ZBM/Btrfs/Boot [0] System & Ops
Tip: Run 'axonwall-tui --nastymap' over SSH for full interactive 6-view topology & Nmap simulator.`;
        break;

      case 'axonwall-hunt-rootkits':
        out = `[Ghost-in-the-Ring & 8-Engine Malware Hunter Audit — ${RELEASE_TAG}]
[PASS] 5-Hook CO-RE BPF-LSM    : socket_bind (CVE-2026-31431), bpf, uring_sqpoll, bpf_token_create & bpf_token_cmd ENFORCED
[PASS] Linux 6.9+ BPF_TOKEN    : 3 bpffs token superblocks active; FORBIDDEN_RING0_TOKEN_PROG_MASK (kprobe/lsm) VETOED
[PASS] /proc/kcore XArray Walk : 16 active bpf_prog structs in prog_idr (matches bpftool: 16/16, 0 hidden)
[PASS] io_uring Ring Audit     : 0 unprivileged SQPOLL threads (iou-sqp-*), kernel.io_uring_disabled=2
[PASS] 8-Engine Malware Suite  : rkhunter, chkrootkit, ClamAV, AIDE, YARA, Lynis, unhide, debsums — 8/8 CLEAN
[PASS] Lynis Hardening Index   : 94 / 100 -> Report written to /var/lib/axonwall/rootkit-audit.json`;
        break;

      case 'axonwallctl':
        if (parts[1] === 'status' || parts[1] === 'ha-status') {
          out = `[Axonwall 2-Host High Availability & Control Plane Status — ${RELEASE_TAG}]
Local Node         : axonwall-fw01 (PRIMARY / MASTER • Boot Mode: ZFSBootMenu / Btrfs + Snapper)
Commit-Confirm     : Confirmed (Bundle SHA-256: 9f8a4d2c • 0 pending rollback timers)
Peer Node          : axonwall-fw02 (10.0.99.2 - HEALTHY, 0.28ms RTT)
mTLS PKI Link      : Verified (ECDSA P-256, TLS 1.3, Signed Payloads: REQUIRED)
VRRP VIPs          : WAN 203.0.113.10/24 (MASTER) | LAN 192.168.100.1/24 (MASTER)
conntrackd FTFW    : Synchronized (2,419 active flows mirrored)
State Replication  : OpenLDAP syncrepl OK | SQLite OK | ZFS tank @ha-sync OK | K3s HA Ready (2/2)`;
        } else if (parts[1] === 'ebpf') {
          out = `[Axonwall Ring-0 eBPF, Dual-Stack XDP & Linux 6.9+ BPF_TOKEN Status — ${RELEASE_TAG}]
XDP Engine         : Dual-Stack IPv4/IPv6 + 802.1Q/802.1ad QinQ (flow_map: 131K LRU | flow6_map: 65K LRU)
XDP Blocklists     : 4 active monotonic TTL XDP_DROP bans (0 internal/management lockouts)
CO-RE BPF-LSM      : 5/5 hooks attached (socket_bind, bpf, uring_sqpoll, bpf_token_create, bpf_token_cmd)
BPF_TOKEN Mounts   : /run/axonwall/bpffs-tokens/{networking-safe, cgroup-observability, firewall-xdp-tc}
Ring-0 Isolation   : kprobe, tracepoint, perf_event, tracing, struct_ops, lsm -> BLOCKED (-EPERM)`;
        } else if (parts[1] === 'harvester' || parts[1] === 'blackbox') {
          out = `[Axonwall Blackbox: Extreme eBPF Threat-LLM Harvester — ${RELEASE_TAG}]
Opt-In Mode        : adaptive (Tier-0 sketches + Canary Dark-Port / memfd escalation)
Ring-0 eBPF Hooks  : ATTACHED (tc_harvester_ingress, tc_harvester_egress, tp_harvester_exec, tp_harvester_memfd)
TLS Uprobe Guard   : uprobe/SSL_write DISABLED (axonwalld, sshd, eluvix, vault, k3s, containerd hardcoded excluded)
Oracle Corpus      : 142 Gold | 38 Silver | 1,240 Benign Sampled | 48 Pinned Gold
Pre-Disk DLP Scrub : 19 secrets redacted prior to write | OpenZFS dataset tank/threat-corpus (zstd, 1.4 GiB / 10 GiB)`;
        } else if (parts[1] === 'kubeconfig') {
          out = `[axonwall-kubeconfig] Read /etc/rancher/k3s/k3s.yaml (group: axonwall-api 0640)
[axonwall-kubeconfig] Bound API server endpoint -> https://192.168.100.1:6443 (Floating LAN VIP)
[axonwall-kubeconfig] Merged context 'axonwall-ha' into ~/.kube/config (mode 0600)`;
        } else if (parts[1] === 'mcp') {
          out = `[Axonwall MCP Security AI Control — 16 Scopes • 14 Resources • 22 Tools]
Master Switch      : DISABLED (Default Safe-Off • /var/lib/axonwall/mcp-settings.json)
Subsystem Coverage : Firewall + Ring-0 eBPF/BPF_TOKEN + KVM/LXC + K3s + OpenZFS NAS
Active Leases      : 0 / 250 (table inet axonwall_mcp & XDP blocklists clean)
Audit Hash Chain   : VERIFIED (/var/lib/axonwall/mcp-audit.jsonl)`;
        } else {
          out = `Usage: axonwallctl <status | validate | diff | apply | confirm | rollback | kernel | ebpf | harvester | zbm | update | plugin | kubeconfig | mcp | cloudinit | config>`;
        }
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'nft':
        if (parts.slice(1).join(' ') === 'list ruleset') {
          out = `table inet axonwall {
    chain prerouting {
        type filter hook prerouting priority -150; policy accept;
        ip saddr @threat_feed_ips counter drop
    }

    chain input {
        type filter hook input priority 0; policy drop;
        ct state established,related accept
        iif "lo" accept
        tcp dport { 22, 80, 443, 2966 } accept comment "emergency-anti-lockout"
        iif "wan" udp dport 51820 accept comment "wireguard-ingress"
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
        ct state established,related accept
        iifname "lan" oifname "wan" accept
        iifname "wg0" oifname "lan" accept
    }

    chain postrouting {
        type nat hook postrouting priority 100; policy accept;
        oifname "wan" masquerade
    }
}`;
        } else {
          out = `Usage: nft list ruleset`;
        }
        break;

      case 'axonwall':
        if (parts[1] === 'status') {
          out = `[Axonwall System Report — ${RELEASE_TAG}]
Appliance Hostname : axonwall-core
OS Release         : Axonwall ${RELEASE_TAG} • Debian 13 (Trixie) Linux 6.12.10-amd64
Web Management     : Listening on https://0.0.0.0:2966 [TLS 1.3]
Data Plane Engine  : nftables 1.1.2 + XDP Fastpath + CO-RE BPF-LSM Guard
Active Conntrack   : 2,419 / 2,000,000 states (0.12%)
WireGuard Peers    : 3 connected (wg0 • Rosenpass McEliece + ML-KEM-512)
Satellite Fleet    : 4 micro-edge nodes synchronized (v24)`;
        } else {
          out = `axonwall: unknown command '${parts.slice(1).join(' ')}'. Try 'axonwall status'.`;
        }
        break;

      case 'ip':
        out = `1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN
    inet 127.0.0.1/8 scope host lo
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP qlen 1000
    inet 198.51.100.22/24 brd 198.51.100.255 scope global eth0
3: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP qlen 1000
    inet 192.168.100.1/24 brd 192.168.100.255 scope global eth1
4: eth2: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP qlen 1000
    inet 10.0.50.1/24 brd 10.0.50.255 scope global eth2
5: wg0: <POINTOPOINT,NOARP,UP,LOWER_UP> mtu 1420 qdisc noqueue state UNKNOWN
    inet 10.10.0.1/24 scope global wg0`;
        break;

      case 'uname':
        out = `Linux axonwall-core 6.12.10-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.12.10-1 (2026-10-10) x86_64 GNU/Linux`;
        break;

      case 'uptime':
        out = ` 11:42:00 up 14 days,  6:32,  2 users,  load average: 0.14, 0.08, 0.05`;
        break;

      case 'cat':
        if (parts[1] === '/etc/issue') {
          out = `================================================================================
Axonwall ${RELEASE_TAG} Appliance (Debian 13 Trixie)
Web Console: https://192.168.100.1:2966
Appliance Console: Login with administrator credentials
================================================================================`;
        } else {
          out = `cat: ${parts[1] || ''}: No such file or directory`;
        }
        break;

      case 'ping':
        const target = parts[1] || '1.1.1.1';
        out = `PING ${target} (${target}) 56(84) bytes of data.
64 bytes from ${target}: icmp_seq=1 ttl=58 time=4.12 ms
64 bytes from ${target}: icmp_seq=2 ttl=58 time=3.98 ms
64 bytes from ${target}: icmp_seq=3 ttl=58 time=4.05 ms
64 bytes from ${target}: icmp_seq=4 ttl=58 time=4.01 ms

--- ${target} ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time 3004ms
rtt min/avg/max/mdev = 3.980/4.040/4.120/0.052 ms`;
        break;

      default:
        out = `bash: ${cmd}: command not found. Type 'help' for available commands.`;
        break;
    }

    setHistory((prev) => [...prev, { command: trimmed, output: out }]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
            <TerminalIcon className="w-6 h-6 text-[var(--theme-accent)]" />
            <span>Interactive Web Shell & Sensor Console</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
            Simulated shell — commands run against canned demo data, not a live appliance. No real
            authenticated CLI access is granted here.
          </p>
        </div>

        <button
          onClick={() => setHistory([])}
          className="px-3 py-1.5 rounded-lg bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] text-xs flex items-center gap-1.5 transition-colors border border-[var(--theme-border)] self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Buffer</span>
        </button>
      </div>

      {/* Suggestion Chips */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="text-[var(--theme-text-muted)] font-sans text-[11px]">Quick Commands:</span>
        {[
          'nft list ruleset',
          'axonwallctl status',
          'axonwallctl ebpf overview',
          'axonwallctl harvester status',
          'axonwall-config',
          'axonwall-tui',
          'axonwall-hunt-rootkits',
          'axonwallctl kubeconfig --vip',
          'axonwallctl mcp status',
        ].map((c) => (
          <button
            key={c}
            onClick={() => executeCommand(c)}
            className="px-2.5 py-1 rounded-md bg-[var(--theme-card)] hover:bg-[var(--theme-card)] border border-[var(--theme-border)] hover:border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] text-[var(--theme-text)] hover:text-[var(--theme-accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          >
            {c}
          </button>
        ))}
      </div>

      {/* Terminal Window */}
      <div className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-xl overflow-hidden shadow-2xl font-mono text-xs">
        {/* Terminal Header */}
        <div className="bg-[var(--theme-card)] border-b border-[var(--theme-border)] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-[color-mix(in_srgb,var(--theme-accent)_80%,transparent)]" />
            <span className="ml-2 text-[var(--theme-text-muted)] text-[11px]">admin@axonwall-core:~ (ttyS0 / web-pty)</span>
          </div>
          <span className="text-[var(--theme-accent)] text-[10px]">SIMULATED • TLS 1.3</span>
        </div>

        {/* Terminal Output */}
        <div className="p-4 space-y-3 min-h-[380px] max-h-[500px] overflow-y-auto">
          {history.map((h, i) => (
            <div key={i} className="space-y-1">
              <div className="flex items-center gap-2 text-[var(--theme-text)]">
                <span className="text-[var(--theme-accent)] font-bold">admin@axonwall-core:~$</span>
                <span className="text-[var(--theme-text)]">{h.command}</span>
              </div>
              <pre className="text-[var(--theme-text)] whitespace-pre-wrap leading-relaxed text-[11px] pl-4 border-l border-[var(--theme-border)]">
                {h.output}
              </pre>
            </div>
          ))}

          {/* Active Input Line */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 text-[var(--theme-text)] pt-1">
            <span className="text-[var(--theme-accent)] font-bold">admin@axonwall-core:~$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type command ('help', 'nft list ruleset', 'axonwall status')..."
              aria-label="Terminal command input"
              className="flex-1 bg-transparent text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] placeholder:text-[var(--theme-text-muted)] font-mono text-xs"
            />
            <button type="submit" aria-label="Run command" className="text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]">
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
