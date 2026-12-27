'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Menu, X } from 'lucide-react';
import { DemoSidebar } from './DemoSidebar';
import { DemoHeader } from './DemoHeader';
import {
  INITIAL_FIREWALL_RULES,
  INITIAL_SERVICES,
  DemoFirewallRule,
  DemoServiceStatus,
  DemoViewKey,
} from './demoState';

// Individual Views
import { LobbyView } from './views/LobbyView';
import { FirewallView } from './views/FirewallView';
import { ThreatDefenseView } from './views/ThreatDefenseView';
import { InterfacesView } from './views/InterfacesView';
import { RoutingView } from './views/RoutingView';
import { VpnView } from './views/VpnView';
import { RELEASE_TAG } from '@/lib/release';

// Code-split the heavier, less-visited views so the initial demo bundle stays lean.
const FleetView = dynamic(() => import('./views/FleetView').then((m) => m.FleetView));
const DiagnosticsView = dynamic(() => import('./views/DiagnosticsView').then((m) => m.DiagnosticsView));
const TerminalView = dynamic(() => import('./views/TerminalView').then((m) => m.TerminalView));
const SystemView = dynamic(() => import('./views/SystemView').then((m) => m.SystemView));
const AiCopilotView = dynamic(() => import('./views/AiCopilotView').then((m) => m.AiCopilotView));
const ConvergedPlatformView = dynamic(() =>
  import('./views/ConvergedPlatformView').then((m) => m.ConvergedPlatformView)
);

export function DemoShell() {
  const searchParams = useSearchParams();
  const initialView = (searchParams.get('view') as DemoViewKey) || 'lobby';

  const [activeView, setActiveView] = useState<DemoViewKey>(initialView);
  const [rules, setRules] = useState<DemoFirewallRule[]>(INITIAL_FIREWALL_RULES);
  const [services] = useState<DemoServiceStatus[]>(INITIAL_SERVICES);
  const [stagedCount, setStagedCount] = useState<number>(0);

  // Commit-Confirm Timer State
  const [isConfirmPending, setIsConfirmPending] = useState(false);
  const [confirmCountdown, setConfirmCountdown] = useState(60);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Reset custom demo theme vars when leaving /demo so site pages always
  // display the canonical Axonwall dark-slate/emerald identity.
  useEffect(() => {
    return () => {
      const root = document.documentElement;
      const vars = [
        '--theme-bg', '--theme-text', '--theme-text-muted', '--theme-card',
        '--theme-card-bg', '--theme-border', '--theme-accent', '--theme-accent-hover',
        '--theme-ring', '--theme-reader-bg', '--theme-reader-text', '--theme-reader-coord',
        '--theme-selection-bg', '--theme-selection-text',
        '--wf-bg', '--wf-text', '--wf-text-muted', '--wf-card-bg',
        '--wf-border', '--wf-accent', '--wf-accent-hover', '--wf-ring',
        '--wf-reader-bg', '--wf-reader-text', '--wf-reader-coord',
        '--wf-selection-bg', '--wf-selection-text',
      ];
      for (const v of vars) root.style.removeProperty(v);
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'axonwall-emerald');
    };
  }, []);

  // Synchronize active view with URL without reload
  const handleSelectView = (view: DemoViewKey) => {
    setActiveView(view);
    setSidebarOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set('view', view);
    window.history.pushState({}, '', url.toString());
  };

  // Rule operations
  const handleToggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
    setStagedCount((prev) => prev + 1);
    showToast('Rule toggled. Change staged in test buffer.');
  };

  const handleAddRule = (newRuleData: Omit<DemoFirewallRule, 'id' | 'packets' | 'bytes'>) => {
    const newRule: DemoFirewallRule = {
      ...newRuleData,
      id: `rule-${Date.now()}`,
      packets: 0,
      bytes: '0 B',
    };
    setRules((prev) => [newRule, ...prev]);
    setStagedCount((prev) => prev + 1);
    showToast('New policy rule staged.');
  };

  const handleDeleteRule = (id: string) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
    setStagedCount((prev) => prev + 1);
    showToast('Rule removed. Change staged.');
  };

  // Commit-Confirm actions
  const handleApplyChanges = () => {
    setIsConfirmPending(true);
    setConfirmCountdown(60);
    setStagedCount(0);
    showToast('Changes applied! 60-second commit-confirm countdown started.');
  };

  const handleConfirmChanges = () => {
    setIsConfirmPending(false);
    showToast('Configuration confirmed permanently to kernel flash!');
  };

  const handleRollbackChanges = () => {
    setIsConfirmPending(false);
    setRules(INITIAL_FIREWALL_RULES);
    setStagedCount(0);
    showToast('Rollback executed: Reverted to previous verified ruleset.');
  };

  const handleResetSandbox = () => {
    setRules(INITIAL_FIREWALL_RULES);
    setStagedCount(0);
    setIsConfirmPending(false);
    showToast('Sandbox reset to factory default configuration.');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Commit-Confirm Countdown Interval — the updater only decrements; the
  // rollback itself runs in the effect below, never inside setState.
  useEffect(() => {
    if (!isConfirmPending) return;
    const interval = setInterval(() => {
      setConfirmCountdown((prev) => (prev <= 0 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isConfirmPending]);

  useEffect(() => {
    if (isConfirmPending && confirmCountdown === 0) {
      handleRollbackChanges();
      setConfirmCountdown(60);
    }
  }, [isConfirmPending, confirmCountdown]);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-text)] font-sans select-none">
      {/* Discreet Sandbox Banner */}
      <div className="bg-[var(--theme-card)] border-b border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] px-4 py-1.5 flex items-center justify-between text-[11px] text-[var(--theme-text)]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-1 rounded text-[var(--theme-text)] hover:text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)] motion-safe:animate-pulse" />
          <span className="font-semibold text-[var(--theme-accent)]">LIVE INTERACTIVE SANDBOX</span>
          <span className="text-[var(--theme-text-muted)]">•</span>
          <span className="hidden sm:inline">Simulated Axonwall {RELEASE_TAG} Appliance</span>
          <span className="text-[var(--theme-text-muted)] hidden sm:inline">•</span>
          <span className="font-mono text-[var(--theme-text-muted)]">Web Console Port 2966</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[var(--theme-text-muted)] hidden md:inline">All changes run locally in your browser memory</span>
        </div>
      </div>

      {/* Main Console Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar — overlay drawer below lg, static column at lg+ */}
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          />
        )}
        <div
          className={`${sidebarOpen ? 'fixed inset-y-0 left-0 z-40 flex' : 'hidden'} lg:static lg:z-auto lg:flex`}
        >
          <DemoSidebar
            activeView={activeView}
            onSelectView={handleSelectView}
            stagedChangesCount={stagedCount}
            rulesCount={rules.length}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <DemoHeader
            stagedCount={stagedCount}
            isConfirmPending={isConfirmPending}
            confirmCountdown={confirmCountdown}
            onApplyChanges={handleApplyChanges}
            onConfirmChanges={handleConfirmChanges}
            onRollbackChanges={handleRollbackChanges}
            onResetSandbox={handleResetSandbox}
          />

          {/* Main Active View */}
          <main id="main-content" className="flex-1 p-4 sm:p-6 overflow-y-auto">
            {activeView === 'lobby' && <LobbyView services={services} onSelectView={handleSelectView} />}
            {activeView === 'firewall' && (
              <FirewallView
                rules={rules}
                stagedCount={stagedCount}
                onToggleRule={handleToggleRule}
                onAddRule={handleAddRule}
                onDeleteRule={handleDeleteRule}
                onApplyChanges={handleApplyChanges}
              />
            )}
            {activeView === 'threats' && <ThreatDefenseView />}
            {activeView === 'interfaces' && <InterfacesView />}
            {activeView === 'routing' && <RoutingView />}
            {activeView === 'vpn' && <VpnView />}
            {activeView === 'fleet' && <FleetView />}
            {activeView === 'storage' && <ConvergedPlatformView key="storage" initialSection="storage" />}
            {activeView === 'compute' && <ConvergedPlatformView key="compute" initialSection="compute" />}
            {activeView === 'migration' && <ConvergedPlatformView key="migration" initialSection="migration" />}
            {activeView === 'diagnostics' && <DiagnosticsView />}
            {activeView === 'terminal' && <TerminalView />}
            {activeView === 'system' && <SystemView />}
            {activeView === 'ai' && <AiCopilotView />}
          </main>
        </div>
      </div>

      {/* Toast Feedback Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 bg-[var(--theme-card)] border border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] text-[var(--theme-accent)] px-4 py-2.5 rounded-xl shadow-2xl text-xs flex items-center gap-2 motion-safe:animate-bounce"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
