'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Cpu,
  Layers,
  ArrowRightLeft,
  FileCode,
  Activity,
  GitBranch,
  Code2,
  Search,
  X,
  Palette,
  Database,
  HardDrive,
  KeyRound,
  Bug,
  Boxes,
  Crosshair,
  Users,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { RELEASE_TAG } from '@/lib/release';
import type { NavEntry, NavManifest, NavSection } from './navTypes';
import { siteEntryHref } from './navTypes';

/**
 * Section icons, keyed by nav.yaml section title. nav.yaml carries no
 * icon field; this map keeps the sidebar's look. Unknown sections fall
 * back to BookOpen.
 */
const SECTION_ICONS: Record<string, LucideIcon> = {
  'Getting Started': BookOpen,
  'Deployment Topologies': Layers,
  'Architecture & Engine': Cpu,
  'High Availability (HA)': ArrowRightLeft,
  'Ring-0 & Host Defense': Bug,
  'Post-Quantum & VPN': KeyRound,
  'Identity, OpenLDAP & SSO': Users,
  'ZFS NAS & Vault Storage': Database,
  'Kubernetes (K3s) & VOW': Layers,
  'KVM & LXC Hypervisor': Boxes,
  'Vigilante Autonomous SOC': Crosshair,
  'Sovereign AI, MCP & CLI': Sparkles,
  'Threat Defense & DNS': ShieldAlert,
  'Migration Studio': FileCode,
  'Live Observability': Activity,
  'Appliance & Telemetry': HardDrive,
  'GitOps & /etc Audit': GitBranch,
  'API & Terraform': Code2,
  'Theming & Ecosystem': Palette,
};

interface DocsSidebarProps {
  nav: NavManifest;
  onClose?: () => void;
}

export function DocsSidebar({ nav, onClose }: DocsSidebarProps) {
  const pathname = usePathname();
  const [search, setSearch] = useState('');

  const guideCount = useMemo(() => {
    const slugs = new Set<string>();
    for (const section of nav.sections) {
      for (const entry of section.entries) {
        if (entry.status === 'live') slugs.add(entry.slug);
      }
    }
    return slugs.size;
  }, [nav]);

  const filteredNavigation = useMemo(() => {
    if (!search.trim()) return nav.sections;
    const q = search.toLowerCase();

    return nav.sections
      .map((section) => {
        const matchingEntries = section.entries.filter((entry) =>
          entry.title.toLowerCase().includes(q),
        );
        if (
          matchingEntries.length > 0 ||
          section.title.toLowerCase().includes(q)
        ) {
          return {
            ...section,
            entries:
              matchingEntries.length > 0 ? matchingEntries : section.entries,
          };
        }
        return null;
      })
      .filter(Boolean) as NavSection[];
  }, [search, nav]);

  return (
    <aside className="w-full h-full flex flex-col bg-[var(--theme-bg)] border-r border-[var(--theme-border)]/80">
      {/* Search Header */}
      <div className="p-4 border-b border-[var(--theme-border)]/80">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)]" />
          <input
            type="text"
            placeholder="Search documentation..."
            aria-label="Search documentation"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]/50 focus:ring-1 focus:ring-[var(--theme-ring)]/50"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Nav Link Tree */}
      <nav aria-label="Documentation" className="flex-1 overflow-y-auto p-4 space-y-6 text-xs">
        {filteredNavigation.map((section) => {
          const Icon = SECTION_ICONS[section.title] ?? BookOpen;
          return (
            <div key={section.title} className="space-y-1.5">
              <div className="flex items-center gap-2 px-2 py-1 text-[var(--theme-text-muted)] font-semibold tracking-wider uppercase text-[11px]">
                <Icon className="w-3.5 h-3.5 text-[var(--theme-accent-hover)]" />
                <span>{section.title}</span>
              </div>
              <ul className="space-y-0.5 ml-2 border-l border-[var(--theme-border)]/60 pl-2">
                {section.entries.map((entry: NavEntry) => {
                  const href = siteEntryHref(entry);
                  const isActive = pathname === href.split('#')[0];
                  return (
                    <li key={`${entry.slug}#${entry.anchor ?? ''}:${entry.title}`}>
                      {entry.status === 'live' ? (
                        <Link
                          href={href}
                          onClick={onClose}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded-md transition ${
                            isActive
                              ? 'bg-[var(--theme-accent)]/10 text-[var(--theme-accent-hover)] font-semibold border-l-2 border-[var(--theme-accent)] rounded-l-none'
                              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]/60'
                          }`}
                        >
                          <span className="truncate">{entry.title}</span>
                          {entry.badge && (
                            <span className="ml-2 shrink-0 whitespace-nowrap text-[10px] px-1 py-0.5 rounded bg-[var(--theme-accent)]/20 text-[var(--theme-accent-hover)] font-mono">
                              {entry.badge}
                            </span>
                          )}
                        </Link>
                      ) : (
                        <span
                          className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-[var(--theme-text-muted)]/50"
                          title="Guide not migrated yet"
                        >
                          <span className="truncate">{entry.title}</span>
                          {entry.badge && (
                            <span className="ml-2 shrink-0 whitespace-nowrap text-[10px] px-1 py-0.5 rounded bg-[var(--theme-accent)]/10 text-[var(--theme-text-muted)] font-mono">
                              {entry.badge}
                            </span>
                          )}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Footer Status */}
      <div className="p-3 border-t border-[var(--theme-border)]/80 text-[11px] text-[var(--theme-text-muted)] flex items-center justify-between">
        <span className="font-mono">Axonwall {RELEASE_TAG}</span>
        <span className="text-[var(--theme-accent-hover)] font-medium">{guideCount} Guides</span>
      </div>
    </aside>
  );
}
