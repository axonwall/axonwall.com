'use client';

import React from 'react';
import Link from 'next/link';
import { ThemeSwitcher } from '../ThemeSwitcher';
import {
  ShieldCheck,
  Cpu,
  Activity,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  UserCheck,
} from 'lucide-react';

interface DemoHeaderProps {
  stagedCount: number;
  isConfirmPending: boolean;
  confirmCountdown: number;
  onApplyChanges: () => void;
  onConfirmChanges: () => void;
  onRollbackChanges: () => void;
  onResetSandbox: () => void;
}

export function DemoHeader({
  stagedCount,
  isConfirmPending,
  confirmCountdown,
  onApplyChanges,
  onConfirmChanges,
  onRollbackChanges,
  onResetSandbox,
}: DemoHeaderProps) {
  return (
    <header className="min-h-14 border-b border-[var(--theme-border)] bg-[color-mix(in_srgb,var(--theme-card)_90%,transparent)] backdrop-blur px-4 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 z-20">
      {/* Left: Appliance Info & Hostname */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] border border-[var(--theme-border)] text-xs">
          <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)] motion-safe:animate-pulse" />
          <span className="font-mono font-semibold text-[var(--theme-text)]">axonwall-core</span>
          <span className="text-[var(--theme-text-muted)] font-mono">|</span>
          <span className="font-mono text-[var(--theme-accent)]">port 2966</span>
        </div>

        {/* Live System Pills */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono text-[var(--theme-text-muted)]">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-card)_60%,transparent)] border border-[var(--theme-border)]">
            <Cpu className="w-3 h-3 text-cyan-400" />
            <span>CPU 14%</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-card)_60%,transparent)] border border-[var(--theme-border)]">
            <Activity className="w-3 h-3 text-[var(--theme-accent)]" />
            <span>RAM 2.1 / 16 GB</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-card)_60%,transparent)] border border-[var(--theme-border)]">
            <ShieldCheck className="w-3 h-3 text-[var(--theme-accent)]" />
            <span>Fastpath: 2.4M States</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--theme-card)_60%,transparent)] border border-[var(--theme-border)] text-[var(--theme-text-muted)]">
            Simulated values
          </span>
        </div>
      </div>

      {/* Center: Commit-Confirm Warning or Staged Alert */}
      <div className="flex-1 flex justify-center">
        {isConfirmPending ? (
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs motion-safe:animate-pulse">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="font-medium">
              Commit-Confirm Active: <strong>{confirmCountdown}s</strong> remaining before rollback
            </span>
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={onConfirmChanges}
                className="px-2 py-0.5 rounded bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold text-[11px] flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                <CheckCircle2 className="w-3 h-3" /> Confirm
              </button>
              <button
                onClick={onRollbackChanges}
                className="px-2 py-0.5 rounded bg-red-600 hover:bg-red-500 text-[var(--theme-text)] font-semibold text-[11px] flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                <RotateCcw className="w-3 h-3" /> Rollback
              </button>
            </div>
          </div>
        ) : stagedCount > 0 ? (
          <button
            onClick={onApplyChanges}
            className="flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>{stagedCount} unsaved rule change{stagedCount > 1 ? 's' : ''} staged</span>
            <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-[10px] font-bold uppercase tracking-wider">
              Apply (60s timer) &rarr;
            </span>
          </button>
        ) : null}
      </div>

      {/* Right Actions: Sandbox Reset, Theme Switcher, Return to Site */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onResetSandbox}
          title="Reset sandbox to factory defaults"
          aria-label="Reset sandbox to factory defaults"
          className="text-xs text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] px-2 py-1 rounded hover:bg-[var(--theme-card)] transition-colors flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Reset Sandbox</span>
        </button>

        <ThemeSwitcher />

        {/* User Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[color-mix(in_srgb,var(--theme-card)_80%,transparent)] border border-[var(--theme-border)] text-xs text-[var(--theme-text)]">
          <UserCheck className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
          <span className="font-medium hidden sm:inline">admin</span>
          <span className="text-[10px] text-[var(--theme-text-muted)] hidden md:inline">(Superadmin)</span>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)] hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)] text-[var(--theme-accent)] font-medium transition-colors"
        >
          <span>Exit Demo</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>
    </header>
  );
}
