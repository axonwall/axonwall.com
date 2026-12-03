'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Flame,
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Search,
  Filter,
  Layers,
  ArrowRight,
  Shield,
  Trash2,
} from 'lucide-react';
import { DemoFirewallRule } from '../demoState';

interface FirewallViewProps {
  rules: DemoFirewallRule[];
  stagedCount: number;
  onToggleRule: (id: string) => void;
  onAddRule: (rule: Omit<DemoFirewallRule, 'id' | 'packets' | 'bytes'>) => void;
  onDeleteRule: (id: string) => void;
  onApplyChanges: () => void;
}

export function FirewallView({
  rules,
  stagedCount,
  onToggleRule,
  onAddRule,
  onDeleteRule,
  onApplyChanges,
}: FirewallViewProps) {
  const [selectedIface, setSelectedIface] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // Move focus into the dialog on open, trap Tab inside it, close on Escape,
  // and return focus to the trigger on close.
  useEffect(() => {
    if (!isAddModalOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const modal = modalRef.current;
    modal
      ?.querySelector<HTMLElement>(
        'input, select, button, [href], textarea, [tabindex]:not([tabindex="-1"])'
      )
      ?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAddModalOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !modal) return;
      const items = Array.from(
        modal.querySelectorAll<HTMLElement>(
          'input, select, button, [href], textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled'));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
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
      lastFocusedRef.current?.focus();
    };
  }, [isAddModalOpen]);

  // New rule form state
  const [desc, setDesc] = useState('');
  const [action, setAction] = useState<'pass' | 'block' | 'reject'>('pass');
  const [iface, setIface] = useState<'wan' | 'lan' | 'opt1' | 'dmz' | 'wg0'>('lan');
  const [proto, setProto] = useState<'tcp' | 'udp' | 'icmp' | 'any'>('tcp');
  const [src, setSrc] = useState('any');
  const [dst, setDst] = useState('any');
  const [dstPort, setDstPort] = useState('2966');

  const filteredRules = rules.filter((r) => {
    if (selectedIface !== 'all' && r.interface !== selectedIface) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        r.description.toLowerCase().includes(q) ||
        r.source.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q) ||
        r.destinationPort.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    onAddRule({
      description: desc.trim(),
      action,
      interface: iface,
      protocol: proto,
      source: src,
      destination: dst,
      destinationPort: dstPort,
      enabled: true,
    });
    setDesc('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--theme-text)] flex items-center gap-2">
            <Flame className="w-6 h-6 text-[var(--theme-accent)]" />
            <span>Firewall Rules & Policies</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
            Declarative nftables state machine compiled directly to Linux kernel fastpath tables.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {stagedCount > 0 && (
            <button
              onClick={onApplyChanges}
              className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[var(--theme-bg)] font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors motion-safe:animate-pulse focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Apply {stagedCount} Staged &rarr;</span>
            </button>
          )}

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Policy Rule</span>
          </button>
        </div>
      </div>

      {/* Interface Filter Pills & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-[var(--theme-card)] border border-[var(--theme-border)] p-2.5 rounded-xl">
        <div className="flex items-center gap-1 overflow-x-auto text-xs font-medium">
          {['all', 'wan', 'lan', 'opt1', 'dmz', 'wg0'].map((i) => (
            <button
              key={i}
              onClick={() => setSelectedIface(i)}
              className={`px-3 py-1.5 rounded-lg uppercase tracking-wider transition-colors ${
                selectedIface === i
                  ? 'bg-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] font-semibold'
                  : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)]'
              } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
            >
              {i === 'all' ? 'All Interfaces' : i}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[var(--theme-text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter rules..."
            aria-label="Filter firewall rules"
            className="w-full bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] border border-[var(--theme-border)] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[color-mix(in_srgb,var(--theme-accent)_50%,transparent)]"
          />
        </div>
      </div>

      {/* Rules Table */}
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Firewall rules table">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">Firewall rules and policies</caption>
            <thead className="bg-[color-mix(in_srgb,var(--theme-bg)_70%,transparent)] border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th scope="col" className="p-3 pl-4">State</th>
                <th scope="col" className="p-3">Action</th>
                <th scope="col" className="p-3">Interface</th>
                <th scope="col" className="p-3">Proto</th>
                <th scope="col" className="p-3">Source</th>
                <th scope="col" className="p-3">Destination</th>
                <th scope="col" className="p-3">Port</th>
                <th scope="col" className="p-3">Description</th>
                <th scope="col" className="p-3">Counters</th>
                <th scope="col" className="p-3 pr-4 text-right">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--theme-border)] font-mono text-[var(--theme-text)]">
              {filteredRules.map((rule) => (
                <tr
                  key={rule.id}
                  className={`hover:bg-[color-mix(in_srgb,var(--theme-text)_8%,transparent)] transition-colors ${
                    !rule.enabled ? 'opacity-50 bg-[color-mix(in_srgb,var(--theme-bg)_40%,transparent)]' : ''
                  }`}
                >
                  {/* Enabled Toggle Switch */}
                  <td className="p-3 pl-4">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={rule.enabled}
                      aria-label={`${rule.enabled ? 'Disable' : 'Enable'} rule: ${rule.description}`}
                      onClick={() => onToggleRule(rule.id)}
                      className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 shrink-0 ${
                        rule.enabled ? 'bg-[var(--theme-accent)]' : 'bg-[var(--theme-border)]'
                      } focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white transition-transform ${
                          rule.enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </td>

                  {/* Action Badge */}
                  <td className="p-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                        rule.action === 'pass'
                          ? 'bg-[color-mix(in_srgb,var(--theme-accent)_15%,transparent)] text-[var(--theme-accent)] border border-[color-mix(in_srgb,var(--theme-accent)_30%,transparent)]'
                          : rule.action === 'block'
                          ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                          : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {rule.action === 'pass' && <CheckCircle2 className="w-3 h-3" />}
                      {rule.action === 'block' && <XCircle className="w-3 h-3" />}
                      {rule.action}
                    </span>
                  </td>

                  {/* Interface */}
                  <td className="p-3 font-semibold uppercase text-[var(--theme-text)] font-sans">{rule.interface}</td>

                  {/* Protocol */}
                  <td className="p-3 uppercase text-[var(--theme-text-muted)]">{rule.protocol}</td>

                  {/* Source */}
                  <td className="p-3 text-[var(--theme-text)] font-sans truncate max-w-[140px]">{rule.source}</td>

                  {/* Destination */}
                  <td className="p-3 text-[var(--theme-text)] font-sans truncate max-w-[140px]">{rule.destination}</td>

                  {/* Port */}
                  <td className="p-3 font-semibold text-[var(--theme-accent)]">{rule.destinationPort}</td>

                  {/* Description */}
                  <td className="p-3 font-sans text-[var(--theme-text)] max-w-[220px] truncate" title={rule.description}>
                    {rule.description}
                  </td>

                  {/* Packet Counters */}
                  <td className="p-3 text-[var(--theme-text-muted)] text-[11px]">
                    <div>{rule.packets.toLocaleString()} pkts</div>
                    <div className="text-[var(--theme-text-muted)]">{rule.bytes}</div>
                  </td>

                  {/* Delete Action */}
                  <td className="p-3 pr-4 text-right">
                    <button
                      onClick={() => onDeleteRule(rule.id)}
                      aria-label={`Delete rule: ${rule.description}`}
                      className="min-w-6 min-h-6 p-1 rounded text-[var(--theme-text-muted)] hover:text-red-400 hover:bg-red-500/10 transition-colors inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                      title="Delete rule"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Rule Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-[color-mix(in_srgb,var(--theme-bg)_80%,transparent)] backdrop-blur-sm flex items-center justify-center p-4">
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-rule-title"
            className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--theme-border)] pb-3">
              <h3 id="add-rule-title" className="font-bold text-base text-[var(--theme-text)] flex items-center gap-2">
                <Plus className="w-4 h-4 text-[var(--theme-accent)]" />
                <span>Create New Firewall Rule</span>
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] text-xs focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-4 text-xs">
              <div>
                <label htmlFor="rule-desc" className="block text-[var(--theme-text-muted)] font-medium mb-1">Rule Description</label>
                <input
                  id="rule-desc"
                  type="text"
                  required
                  placeholder="e.g. Allow Inbound Admin Console (Port 2966)"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2.5 text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rule-action" className="block text-[var(--theme-text-muted)] font-medium mb-1">Action</label>
                  <select
                    id="rule-action"
                    value={action}
                    onChange={(e) => setAction(e.target.value as any)}
                    className="w-full bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
                  >
                    <option value="pass">Pass (Accept)</option>
                    <option value="block">Block (Drop)</option>
                    <option value="reject">Reject (ICMP Unreachable)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rule-iface" className="block text-[var(--theme-text-muted)] font-medium mb-1">Interface</label>
                  <select
                    id="rule-iface"
                    value={iface}
                    onChange={(e) => setIface(e.target.value as any)}
                    className="w-full bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
                  >
                    <option value="lan">LAN (eth1)</option>
                    <option value="wan">WAN (eth0)</option>
                    <option value="opt1">OPT1 (eth2)</option>
                    <option value="dmz">DMZ (eth3)</option>
                    <option value="wg0">WireGuard (wg0)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="rule-proto" className="block text-[var(--theme-text-muted)] font-medium mb-1">Protocol</label>
                  <select
                    id="rule-proto"
                    value={proto}
                    onChange={(e) => setProto(e.target.value as any)}
                    className="w-full bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
                  >
                    <option value="tcp">TCP</option>
                    <option value="udp">UDP</option>
                    <option value="icmp">ICMP</option>
                    <option value="any">ANY</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rule-src" className="block text-[var(--theme-text-muted)] font-medium mb-1">Source</label>
                  <input
                    id="rule-src"
                    type="text"
                    value={src}
                    onChange={(e) => setSrc(e.target.value)}
                    className="w-full bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
                  />
                </div>
                <div>
                  <label htmlFor="rule-port" className="block text-[var(--theme-text-muted)] font-medium mb-1">Port</label>
                  <input
                    id="rule-port"
                    type="text"
                    value={dstPort}
                    onChange={(e) => setDstPort(e.target.value)}
                    placeholder="2966, 443"
                    className="w-full bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)] focus:border-[var(--theme-accent)]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[var(--theme-card)] hover:bg-[var(--theme-border)] text-[var(--theme-text)] font-medium focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-text)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-ring)]"
                >
                  Stage Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
