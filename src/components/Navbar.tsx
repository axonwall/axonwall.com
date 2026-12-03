'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Layers,
  Zap,
  Cpu,
  EyeOff,
  FileText,
  ShieldAlert,
  ArrowRightLeft,
  Terminal,
  Sparkles,
  Server,
  Download,
  ExternalLink,
  Menu,
  X,
  KeyRound,
  Bug,
  Database,
  Lock,
  Boxes,
  Bot,
  Users,
  Binary,
} from 'lucide-react';
import { Logo } from './Logo';
import { ThemeSwitcher } from './ThemeSwitcher';
import { RELEASE_TAG } from '@/lib/release';

interface DropdownItem {
  title: string;
  desc: string;
  href: string;
  icon: any;
  badge?: string;
  external?: boolean;
}

const PRODUCT_ITEMS: DropdownItem[] = [
  {
    title: 'Why Linux & nftables',
    desc: 'Replacing legacy BSD packet filters with Linux 6.12 LTS multi-core scaling',
    href: '/#why-axonwall',
    icon: Layers,
  },
  {
    title: '5 Modular Core Roles & Ring-0 Defense',
    desc: 'core-firewall, core-nas, core-k3s, core-virt, core-vigilante & CO-RE BPF-LSM',
    href: '/#features',
    icon: Zap,
    badge: '5 Roles',
  },
  {
    title: 'Vigilante Autonomous SOC & SOAR',
    desc: 'Autonomous containment, honeynet deception mesh, PCAP forensics & data lake',
    href: '/docs/vigilante-cyber-ops',
    icon: ShieldAlert,
    badge: 'SOC',
  },
  {
    title: 'MCP Security AI & Tactical Leases',
    desc: 'Disabled-by-default kill switch, blast-radius guardrails & TTL nftables leases',
    href: '/docs/mcp-ai-control',
    icon: Bot,
    badge: 'MCP',
  },
  {
    title: 'KVM & LXC Hypervisor Compute',
    desc: 'Virtual machines, LXC containers, VFIO GPU/PCIe passthrough & VXLAN SDN',
    href: '/docs/kvm-lxc-hypervisor',
    icon: Boxes,
    badge: 'KVM/LXC',
  },
  {
    title: 'Super-Slim Edge NGFW (UEFI UKI)',
    desc: 'Zero-surface single-file EFI UKI with pure-Go PID 1 (/init) & CONFIG_MODULES=n',
    href: '/docs/edge-uki-ngfw',
    icon: Cpu,
    badge: 'UKI',
  },
  {
    title: 'Custom Hardened Kernels & Studio',
    desc: 'Universal KSPP + k3s + ZFS + eBPF Linux 6.12 LTS kernels & localmodconfig studio',
    href: '/docs/custom-kernel',
    icon: Lock,
    badge: 'KSPP',
  },
  {
    title: 'Eluvix Sovereign AI Router & DLP',
    desc: 'Switchyard 4-tier routing, PrivacyGuard PII/secret DLP & 8 agent harnesses',
    href: '/docs/eluvix-ai-router',
    icon: Sparkles,
    badge: 'AI DLP',
  },
  {
    title: 'Post-Quantum Rosenpass VPN',
    desc: 'Classic McEliece 460896 + ML-KEM-512 (Kyber-512) hybrid WireGuard PSK rotation',
    href: '/docs/post-quantum-rosenpass',
    icon: KeyRound,
    badge: 'PQ-KEM',
  },
  {
    title: 'Unified OpenLDAP & OIDC SSO',
    desc: 'Zero-touch RBAC & directory federation across Web UI, K3s, VOW, Vigilante & RADIUS',
    href: '/docs/identity-openldap-sso',
    icon: Users,
    badge: 'SSO',
  },
  {
    title: 'Individual Defense & TCO Savings',
    desc: 'Personal perimeter sovereignty and TCO calculator vs. proprietary firewalls',
    href: '/#personal-sovereignty',
    icon: EyeOff,
  },
];

const DOCS_ITEMS: DropdownItem[] = [
  {
    title: `Documentation Hub (${RELEASE_TAG})`,
    desc: 'All 26 technical guides: Btrfs + Snapper, Minimal Edition, Blackbox Harvester, KSPP kernels, Browser K9s & API',
    href: '/docs',
    icon: FileText,
    badge: '26 Guides',
  },
  {
    title: 'Blackbox Threat-LLM Harvester',
    desc: 'Opt-in Ring-0 TCX/tracepoint flight recorder, DLP scrubber & SFT/Parquet exporter',
    href: '/docs/threat-harvester',
    icon: Binary,
    badge: 'eBPF+LLM',
  },
  {
    title: 'Custom Hardened Kernels & Studio',
    desc: 'Hardware-locked localmodconfig builds, 25-check audit & ZBM safe staging',
    href: '/docs/custom-kernel',
    icon: Lock,
    badge: 'KSPP',
  },
  {
    title: 'MCP Security AI & Guardrails',
    desc: 'Model Context Protocol kill switch, table inet axonwall_mcp & TTL tactical leases',
    href: '/docs/mcp-ai-control',
    icon: Bot,
    badge: 'New',
  },
  {
    title: 'Vigilante Autonomous SOC',
    desc: 'SOAR active containment, deception mesh, PCAP forensics & 12 SOC packages',
    href: '/docs/vigilante-cyber-ops',
    icon: ShieldAlert,
    badge: 'New',
  },
  {
    title: 'KVM & LXC Hypervisor',
    desc: 'QEMU/KVM VMs, LXC containers, VFIO passthrough, Cloud-Init & Hosted Edge UKI',
    href: '/docs/kvm-lxc-hypervisor',
    icon: Boxes,
    badge: 'New',
  },
  {
    title: 'OpenLDAP & Enterprise SSO',
    desc: 'Multi-provider syncrepl, OIDC/SAML SSO, FreeRADIUS & cross-stack federation',
    href: '/docs/identity-openldap-sso',
    icon: Users,
    badge: 'SSO',
  },
  {
    title: 'Eluvix Sovereign AI Router',
    desc: 'Switchyard 4-tier routing, reversible PII/secret tokenization & agent harnesses',
    href: '/docs/eluvix-ai-router',
    icon: Sparkles,
    badge: 'AI',
  },
  {
    title: 'Super-Slim Edge NGFW (UEFI UKI)',
    desc: 'Single-file EFI UKI, pure-Go PID 1, Cloud-Init, Dual-Stack IPv6 & Edge HA',
    href: '/docs/edge-uki-ngfw',
    icon: Cpu,
    badge: 'UKI',
  },
  {
    title: 'Ghost-in-the-Ring & BPF-LSM Guard',
    desc: 'CVE-2026-31431 Copy Fail block, io_uring lockdown, PMU LBR & 6 malware engines',
    href: '/docs/ghost-in-the-ring-rootkits',
    icon: Bug,
    badge: 'Ring-0',
  },
  {
    title: 'ZFSBootMenu, Btrfs + Snapper & 2-Host HA',
    desc: 'UEFI ZFS Boot Environments, Btrfs + Snapper Root RAID-1, Minimal edition & 2-Host HA cluster',
    href: '/docs/installer-raid-zfs',
    icon: Database,
    badge: 'ZBM/Btrfs',
  },
  {
    title: 'Neovim Super Configurator & CLI',
    desc: 'Form-driven Lua TUI (axonwall-config), axonwall-opshell & Etckeeper Git diffs',
    href: '/docs/cli-super-configurator',
    icon: Terminal,
    badge: 'TUI',
  },
];

const EXPLORE_ITEMS: DropdownItem[] = [
  {
    title: `Releases & Downloads (${RELEASE_TAG})`,
    desc: 'Unified NGFW + Minimal + Vault + K3s-Storage ISO, Edge UKI (.efi), Cloud QCOW2 & .deb',
    href: '/releases',
    icon: Download,
    badge: RELEASE_TAG,
  },
  {
    title: 'Live Web Console Demo',
    desc: 'Full-featured interactive appliance sandbox running in your browser',
    href: '/demo/',
    icon: Sparkles,
    badge: 'Sandbox',
  },
  {
    title: 'System Architecture Blueprint',
    desc: '5 core roles, 12 /etc/axonwall/*.yaml files, BPF-LSM Ring-0 & data plane design',
    href: '/architecture',
    icon: Lock,
  },
  {
    title: 'Hardware Appliances',
    desc: 'Turnkey 1U/2U rackmount and fanless mini-desktop appliances with port 2966',
    href: '/#appliances',
    icon: Server,
  },
  {
    title: 'GitHub Repository',
    desc: 'Open-source GPLv2 source code, issues, PRs, and community roadmap',
    href: 'https://github.com/axonwall/axonwall',
    icon: ExternalLink,
    external: true,
  },
];

type MenuId = 'product' | 'docs' | 'explore';

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const panelRefs = useRef<Partial<Record<MenuId, HTMLDivElement | null>>>({});
  const openMenuRef = useRef<MenuId | null>(null);
  openMenuRef.current = openMenu;

  // Close dropdown on outside click or Escape key (Escape returns focus to the trigger)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        const wasOpen = openMenuRef.current;
        setOpenMenu(null);
        setMobileMenuOpen(false);
        if (wasOpen) {
          triggerRefs.current[wasOpen]?.focus();
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleDropdown = (menu: MenuId) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  // Arrow-key navigation between the links inside an open dropdown panel.
  const handlePanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href]'));
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown') {
      nextIndex = currentIndex + 1 >= items.length ? 0 : currentIndex + 1;
    } else if (event.key === 'ArrowUp') {
      nextIndex = currentIndex - 1 < 0 ? items.length - 1 : currentIndex - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    items[nextIndex].focus();
  };

  // ArrowDown on a trigger opens its menu and moves focus to the first item.
  const handleTriggerKeyDown = (menu: MenuId) => (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    if (openMenu !== menu) {
      setOpenMenu(menu);
    }
    requestAnimationFrame(() => {
      panelRefs.current[menu]?.querySelector<HTMLElement>('a[href]')?.focus();
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--theme-bg)]/95 border-b border-[var(--theme-border)]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" ref={navRef}>
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Logo variant="badge" size="sm" showSubtext={false} />
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-lg text-[var(--theme-text)] tracking-tight group-hover:text-[var(--theme-accent-hover)] transition-colors">
              Axonwall
            </span>
            <span className="hidden sm:inline text-[10px] text-[var(--theme-accent-hover)] font-mono uppercase px-1.5 py-0.5 rounded bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/20 font-semibold">
              Linux + nftables
            </span>
          </div>
        </Link>

        {/* Center: Simplified Dropdown Menus */}
        <nav className="hidden md:flex items-center gap-1 sm:gap-2">
          {/* Dropdown 1: Product / Platform */}
          <div className="relative">
            <button
              id="nav-trigger-product"
              ref={(el) => {
                triggerRefs.current.product = el;
              }}
              onClick={() => toggleDropdown('product')}
              onKeyDown={handleTriggerKeyDown('product')}
              aria-expanded={openMenu === 'product'}
              aria-haspopup="true"
              aria-controls="nav-menu-product"
              className={`flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                openMenu === 'product'
                  ? 'text-[var(--theme-accent-hover)] bg-[var(--theme-border)]/60'
                  : 'text-[var(--theme-text)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/60'
              }`}
            >
              <span>Platform</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'product' ? 'rotate-180 text-[var(--theme-accent-hover)]' : 'text-[var(--theme-text-muted)]'
                }`}
              />
            </button>

            {openMenu === 'product' && (
              <div
                id="nav-menu-product"
                ref={(el) => {
                  panelRefs.current.product = el;
                }}
                role="menu"
                aria-labelledby="nav-trigger-product"
                onKeyDown={handlePanelKeyDown}
                className="absolute left-0 mt-2 w-96 max-h-[80vh] overflow-y-auto p-2 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-2xl space-y-1 z-50 duration-150"
              >
                {PRODUCT_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--theme-border)]/70 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/20 text-[var(--theme-accent-hover)] group-hover:bg-[var(--theme-accent)] group-hover:text-[var(--theme-bg)] transition-colors mt-0.5 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-semibold text-[var(--theme-text)] group-hover:text-[var(--theme-accent-hover)] transition-colors">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--theme-text-muted)] leading-snug mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dropdown 2: Documentation */}
          <div className="relative">
            <button
              id="nav-trigger-docs"
              ref={(el) => {
                triggerRefs.current.docs = el;
              }}
              onClick={() => toggleDropdown('docs')}
              onKeyDown={handleTriggerKeyDown('docs')}
              aria-expanded={openMenu === 'docs'}
              aria-haspopup="true"
              aria-controls="nav-menu-docs"
              className={`flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                openMenu === 'docs'
                  ? 'text-[var(--theme-accent-hover)] bg-[var(--theme-border)]/60'
                  : 'text-[var(--theme-text)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/60'
              }`}
            >
              <span>Documentation</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'docs' ? 'rotate-180 text-[var(--theme-accent-hover)]' : 'text-[var(--theme-text-muted)]'
                }`}
              />
            </button>

            {openMenu === 'docs' && (
              <div
                id="nav-menu-docs"
                ref={(el) => {
                  panelRefs.current.docs = el;
                }}
                role="menu"
                aria-labelledby="nav-trigger-docs"
                onKeyDown={handlePanelKeyDown}
                className="absolute left-0 mt-2 w-96 max-h-[80vh] overflow-y-auto p-2 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-2xl space-y-1 z-50 duration-150"
              >
                {DOCS_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--theme-border)]/70 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-[var(--theme-bg)] transition-colors mt-0.5 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-semibold text-[var(--theme-text)] group-hover:text-cyan-300 transition-colors">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--theme-text-muted)] leading-snug mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dropdown 3: Explore & Demo */}
          <div className="relative">
            <button
              id="nav-trigger-explore"
              ref={(el) => {
                triggerRefs.current.explore = el;
              }}
              onClick={() => toggleDropdown('explore')}
              onKeyDown={handleTriggerKeyDown('explore')}
              aria-expanded={openMenu === 'explore'}
              aria-haspopup="true"
              aria-controls="nav-menu-explore"
              className={`flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                openMenu === 'explore'
                  ? 'text-[var(--theme-accent-hover)] bg-[var(--theme-border)]/60'
                  : 'text-[var(--theme-text)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/60'
              }`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'explore' ? 'rotate-180 text-[var(--theme-accent-hover)]' : 'text-[var(--theme-text-muted)]'
                }`}
              />
            </button>

            {openMenu === 'explore' && (
              <div
                id="nav-menu-explore"
                ref={(el) => {
                  panelRefs.current.explore = el;
                }}
                role="menu"
                aria-labelledby="nav-trigger-explore"
                onKeyDown={handlePanelKeyDown}
                className="absolute left-0 mt-2 w-80 p-2 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-2xl space-y-1 z-50 duration-150"
              >
                {EXPLORE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isExternal = item.external;
                  const Comp = isExternal ? 'a' : Link;
                  const extraProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};
                  return (
                    <Comp
                      key={item.title}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      role="menuitem"
                      {...(extraProps as any)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--theme-border)]/70 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-[var(--theme-bg)] transition-colors mt-0.5 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-semibold text-[var(--theme-text)] group-hover:text-indigo-300 transition-colors">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[var(--theme-accent)]/20 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--theme-text-muted)] leading-snug mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </Comp>
                  );
                })}
              </div>
            )}
          </div>

          {/* Direct link: Releases */}
          <Link
            href="/releases"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--theme-text)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)]/60 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[var(--theme-accent-hover)]" />
            <span>Releases</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30">
              {RELEASE_TAG}
            </span>
          </Link>
        </nav>

        {/* Right Actions: Theme Switcher & Order Button at the end */}
        <div className="flex items-center gap-3">
          <ThemeSwitcher />

          {/* Order Button at the end */}
          <Link
            href="/#appliances"
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-bg)] transition shadow-lg shadow-black/60 flex items-center gap-1.5"
          >
            <Server className="w-3.5 h-3.5" />
            <span>Order</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-card)]/95 backdrop-blur-xl px-4 py-4 max-h-[82vh] overflow-y-auto space-y-4 duration-150">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-[var(--theme-text-muted)] uppercase tracking-wider block px-2">
              Platform
            </span>
            {PRODUCT_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--theme-text)] hover:bg-[var(--theme-border)]"
              >
                <span>{item.title}</span>
                {item.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="space-y-1 border-t border-[var(--theme-border)]/60 pt-3">
            <span className="text-[11px] font-semibold text-[var(--theme-text-muted)] uppercase tracking-wider block px-2">
              Documentation
            </span>
            {DOCS_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--theme-text)] hover:bg-[var(--theme-border)]"
              >
                <span>{item.title}</span>
                {item.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="space-y-1 border-t border-[var(--theme-border)]/60 pt-3">
            <span className="text-[11px] font-semibold text-[var(--theme-text-muted)] uppercase tracking-wider block px-2">
              Explore &amp; Demo
            </span>
            {EXPLORE_ITEMS.map((item) => {
              const Comp = item.external ? 'a' : Link;
              const extra = item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
              return (
                <Comp
                  key={item.title}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  {...(extra as any)}
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--theme-text)] hover:bg-[var(--theme-border)]"
                >
                  <span>{item.title}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[var(--theme-accent)]/15 text-[var(--theme-accent-hover)] border border-[var(--theme-accent)]/30">
                      {item.badge}
                    </span>
                  )}
                </Comp>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[var(--theme-border)]">
            <Link
              href="/#appliances"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-bg)] flex items-center justify-center gap-2 shadow-lg shadow-black/60"
            >
              <Server className="w-4 h-4" />
              <span>Order Appliance</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
