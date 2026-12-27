'use client';

import React, { useState, useMemo } from 'react';
import { Logo } from '../Logo';
import {
  LayoutDashboard,
  Flame,
  Globe,
  MapPin,
  Radio,
  Ban,
  Network,
  Layers,
  Route,
  Compass,
  Server,
  KeyRound,
  ShieldCheck,
  Activity,
  Wrench,
  Binary,
  Terminal,
  Settings,
  Building2,
  RefreshCw,
  HardDrive,
  Sparkles,
  Wifi,
  Search,
  X,
  ChevronDown,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { DemoViewKey } from './demoState';
import { RELEASE_TAG } from '@/lib/release';
export type { DemoViewKey };

interface NavItem {
  id: DemoViewKey;
  name: string;
  icon: any;
  badge?: string;
}

interface NavGroup {
  id: string;
  name: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'overview',
    name: 'Overview',
    items: [
      { id: 'lobby', name: 'Dashboard / Lobby', icon: LayoutDashboard },
      { id: 'ai', name: 'AI Security Copilot', icon: Sparkles, badge: 'AI' },
    ],
  },
  {
    id: 'firewall-sec',
    name: 'Firewall & Protection',
    items: [
      { id: 'firewall', name: 'Firewall Rules & NAT', icon: Flame, badge: '8' },
      { id: 'threats', name: 'Threat Defense & Blocklists', icon: ShieldAlert, badge: 'Active' },
    ],
  },
  {
    id: 'networking',
    name: 'Networking & Fabric',
    items: [
      { id: 'interfaces', name: 'Interfaces & Multi-WAN', icon: Network },
      { id: 'routing', name: 'Routing, SD-WAN & FRR', icon: Route, badge: 'BGP' },
      { id: 'vpn', name: 'WireGuard & PQ-Mesh VPN', icon: KeyRound, badge: 'PQ' },
      { id: 'fleet', name: 'Edge Satellites (Fleet)', icon: Wifi, badge: '4' },
    ],
  },
  {
    id: 'converged-infra',
    name: 'Storage, Virt & K3s',
    items: [
      { id: 'storage', name: 'OpenZFS 2.3 NAS & SAN', icon: HardDrive, badge: 'ZFS' },
      { id: 'compute', name: 'KVM, LXC & Cilium K3s', icon: Server, badge: 'KVM' },
      { id: 'migration', name: '9-Vendor Migration Studio', icon: RefreshCw, badge: '9x' },
    ],
  },
  {
    id: 'ops-system',
    name: 'Operations & System',
    items: [
      { id: 'diagnostics', name: 'Packet Tracer (nftables)', icon: Layers, badge: 'Trace' },
      { id: 'terminal', name: 'Web Shell & Terminal', icon: Terminal, badge: 'CLI' },
      { id: 'system', name: 'System, A/B, Git & SSO', icon: Settings },
    ],
  },
];

interface DemoSidebarProps {
  activeView: DemoViewKey;
  onSelectView: (view: DemoViewKey) => void;
  stagedChangesCount?: number;
  rulesCount?: number;
}

export function DemoSidebar({
  activeView,
  onSelectView,
  stagedChangesCount = 0,
  rulesCount = 8,
}: DemoSidebarProps) {
  const [search, setSearch] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return NAV_GROUPS;
    const query = search.toLowerCase();
    return NAV_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => item.name.toLowerCase().includes(query)),
    })).filter((group) => group.items.length > 0);
  }, [search]);

  return (
    <aside className="w-64 flex-shrink-0 bg-[var(--theme-card)] border-r border-[var(--theme-border)] flex flex-col h-full select-none">
      {/* Brand Header */}
      <div className="p-4 border-b border-[var(--theme-border)] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Logo variant="icon" size="sm" showSubtext={false} />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-tight text-[var(--theme-text)]">Axonwall</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]">
                SANDBOX
              </span>
            </div>
            <p className="text-[11px] text-[var(--theme-text-muted)] font-mono">Port 2966 • Appliance</p>
          </div>
        </div>
      </div>

      {/* Quick Search */}
      <div className="p-3 border-b border-[var(--theme-border)]">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[var(--theme-text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search console..."
            aria-label="Search console"
            className="w-full bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] border border-[var(--theme-border)] rounded-md pl-8 pr-7 py-1.5 text-xs text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[color-mix(in_srgb,var(--theme-accent)_50%,transparent)]"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-1 top-1 w-6 h-6 flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4 text-xs">
        {filteredGroups.map((group) => {
          const isCollapsed = !!collapsedGroups[group.id];
          return (
            <div key={group.id} className="space-y-1">
              <button
                onClick={() => toggleGroup(group.id)}
                aria-expanded={!isCollapsed}
                className="w-full flex items-center justify-between px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                <span>{group.name}</span>
                {isCollapsed ? (
                  <ChevronRight className="w-3 h-3 text-[var(--theme-text-muted)]" />
                ) : (
                  <ChevronDown className="w-3 h-3 text-[var(--theme-text-muted)]" />
                )}
              </button>

              {!isCollapsed && (
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = activeView === item.id;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => onSelectView(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg font-medium transition-all ${
                          isActive
                            ? 'bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] shadow-sm'
                            : 'text-[var(--theme-text)] hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)] hover:text-[var(--theme-text)]'
                        } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)]'}`} />
                          <span className="truncate">{item.name}</span>
                        </div>
                        {item.id === 'firewall' && stagedChangesCount > 0 ? (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 motion-safe:animate-pulse">
                            +{stagedChangesCount} staged
                          </span>
                        ) : item.badge ? (
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                              isActive
                                ? 'bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]'
                                : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]'
                            }`}
                          >
                            {item.id === 'firewall' ? String(rulesCount) : item.badge}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-[var(--theme-border)] bg-[color-mix(in_srgb,var(--theme-bg)_40%,transparent)] text-[11px] text-[var(--theme-text-muted)] space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[var(--theme-text-muted)]">Appliance Release:</span>
          <span className="text-[var(--theme-accent)] font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] motion-safe:animate-pulse" />
            {RELEASE_TAG} (6.12 LTS)
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--theme-text-muted)]">Dual-Root Slot:</span>
          <span className="text-[var(--theme-text)] font-mono">Slot A [axon_root_a]</span>
        </div>
      </div>
    </aside>
  );
}
