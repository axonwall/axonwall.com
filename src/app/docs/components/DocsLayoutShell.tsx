'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Menu, X, ExternalLink, Github, ArrowLeft } from 'lucide-react';
import { DocsSidebar } from './DocsSidebar';
import { Logo } from '../../../components/Logo';
import { ThemeSwitcher } from '../../../components/ThemeSwitcher';
import type { NavManifest } from './navTypes';

/**
 * Client shell for the docs layout: header, mobile drawer state, and the
 * sidebar slots. The nav data comes from the server layout (loaded from
 * the docs submodule's nav.yaml at build time) as a plain prop, so this
 * client component never imports the server-side nav loader.
 */
export function DocsLayoutShell({
  nav,
  children,
}: {
  nav: NavManifest;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // P1-3: move focus into the drawer on open, trap Tab inside it, close on
  // Escape, and restore focus to the hamburger on close.
  useEffect(() => {
    if (!mobileOpen) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    drawerRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col selection:bg-[var(--theme-selection-bg)] selection:text-[var(--theme-selection-text)]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--theme-bg)]/90 border-b border-[var(--theme-border)]/80 h-16 shrink-0 flex items-center px-4 sm:px-8 justify-between">
        <div className="flex items-center gap-4">
          <button
            ref={hamburgerRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-border)] transition"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            aria-controls="docs-mobile-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="flex items-center gap-3 group">
            <Logo variant="badge" size="sm" showSubtext={false} />
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-lg text-[var(--theme-text)] tracking-tight group-hover:text-[var(--theme-accent-hover)] transition">Axonwall</span>
              <span className="text-xs font-semibold text-[var(--theme-accent-hover)] font-mono uppercase px-1.5 py-0.5 rounded bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/20">
                Docs
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium">
          <ThemeSwitcher />
          <Link
            href="/"
            className="hidden sm:flex items-center gap-1.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition px-2.5 py-1.5 rounded-lg hover:bg-[var(--theme-border)]/50"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <Link
            href="/architecture"
            className="hidden sm:inline-block text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition px-2.5 py-1.5 rounded-lg hover:bg-[var(--theme-border)]/50"
          >
            Architecture
          </Link>
          <Link
            href="/releases"
            className="hidden sm:inline-block text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition px-2.5 py-1.5 rounded-lg hover:bg-[var(--theme-border)]/50"
          >
            Releases
          </Link>
          <a
            href="https://github.com/axonwall/axonwall"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition px-3 py-1.5 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] hover:border-[var(--theme-border)]"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-72 shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
          <DocsSidebar nav={nav} />
        </div>

        {/* Mobile Sidebar Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-[var(--theme-bg)]/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <div
              ref={drawerRef}
              id="docs-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Documentation menu"
              tabIndex={-1}
              className="relative z-10 w-4/5 max-w-sm h-full bg-[var(--theme-bg)] border-r border-[var(--theme-border)] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--theme-border)]">
                <span className="font-bold text-sm text-[var(--theme-text)]">Documentation Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 rounded text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <DocsSidebar nav={nav} onClose={() => setMobileOpen(false)} />
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 px-6 sm:px-10 lg:px-12 py-10 max-w-4xl">
          {children}
        </main>
      </div>
    </div>
  );
}
