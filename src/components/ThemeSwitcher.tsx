'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Palette,
  Check,
  Upload,
  Download,
  Globe,
  Trash2,
  RefreshCw,
  X,
  ExternalLink,
  Sliders,
} from 'lucide-react';
import {
  BUILTIN_THEMES,
  AxonwallTheme,
  applyTheme,
  getStoredThemeId,
  getStoredCustomThemes,
  saveCustomTheme,
  deleteCustomTheme,
  importThemeFromJSON,
  fetchThemesFromRemote,
  exportThemeToJSON,
  getThemeById,
  DEFAULT_THEME_ID,
} from '../lib/themes';

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'custom' | 'import'>('presets');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeThemeId, setActiveThemeId] = useState<string>(DEFAULT_THEME_ID);
  const [customThemes, setCustomThemes] = useState<AxonwallTheme[]>([]);
  const [remoteUrl, setRemoteUrl] = useState('');
  const [remoteLoading, setRemoteLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Custom color tuning state
  const [tunedColors, setTunedColors] = useState<{
    bg: string;
    text: string;
    cardBg: string;
    border: string;
    accent: string;
  }>({
    bg: '#080c14',
    text: '#f1f5f9',
    cardBg: '#0e1526',
    border: '#1e293b',
    accent: '#10b981',
  });
  const [customThemeName, setCustomThemeName] = useState('');

  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize theme on mount
  useEffect(() => {
    const storedId = getStoredThemeId();
    const storedCustoms = getStoredCustomThemes();
    setActiveThemeId(storedId);
    setCustomThemes(storedCustoms);

    const theme = getThemeById(storedId, storedCustoms);
    applyTheme(theme);

    setTunedColors({
      bg: theme.colors.bg,
      text: theme.colors.text,
      cardBg: theme.colors.cardBg,
      border: theme.colors.border,
      accent: theme.colors.accent,
    });
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  // Dialog behavior: move focus into the panel on open, trap Tab inside
  // it, close on Escape, and return focus to the trigger on close.
  useEffect(() => {
    if (!isOpen) return;
    const modal = modalRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    modal?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !modal) return;
      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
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
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      (triggerRef.current ?? previouslyFocused)?.focus();
    };
  }, [isOpen]);

  const activeTheme = getThemeById(activeThemeId, customThemes);

  const handleSelectTheme = (theme: AxonwallTheme) => {
    setActiveThemeId(theme.id);
    applyTheme(theme);
    setTunedColors({
      bg: theme.colors.bg,
      text: theme.colors.text,
      cardBg: theme.colors.cardBg,
      border: theme.colors.border,
      accent: theme.colors.accent,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const imported = importThemeFromJSON(content);
        const importedList = Array.isArray(imported) ? imported : [imported];

        let updatedList: AxonwallTheme[] = [];
        for (const t of importedList) {
          updatedList = saveCustomTheme(t);
        }
        setCustomThemes(updatedList);

        if (importedList.length > 0) {
          handleSelectTheme(importedList[0]);
          setFeedbackMessage({
            text: `Successfully imported ${importedList.length} theme(s): ${importedList.map((t) => t.name).join(', ')}`,
            type: 'success',
          });
        }
      } catch (err: any) {
        setFeedbackMessage({
          text: err?.message || 'Failed to import theme JSON file.',
          type: 'error',
        });
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const handleFetchRemote = async () => {
    if (!remoteUrl.trim()) {
      setFeedbackMessage({ text: 'Please enter a URL or GitHub repository.', type: 'error' });
      return;
    }
    setRemoteLoading(true);
    setFeedbackMessage(null);
    try {
      const themes = await fetchThemesFromRemote(remoteUrl);
      let updatedList: AxonwallTheme[] = [];
      for (const t of themes) {
        updatedList = saveCustomTheme(t);
      }
      setCustomThemes(updatedList);
      if (themes.length > 0) {
        handleSelectTheme(themes[0]);
        setFeedbackMessage({
          text: `Imported ${themes.length} theme(s) from remote source!`,
          type: 'success',
        });
        setRemoteUrl('');
      }
    } catch (err: any) {
      setFeedbackMessage({
        text: err?.message || 'Failed to fetch themes from URL.',
        type: 'error',
      });
    } finally {
      setRemoteLoading(false);
    }
  };

  const handleSaveTunedTheme = () => {
    const name = customThemeName.trim() || `Custom ${activeTheme.name}`;
    const id = `custom-${Date.now()}`;
    const newTheme: AxonwallTheme = {
      id,
      name,
      description: 'User-customized color palette',
      category: 'custom',
      isDark: activeTheme.isDark,
      colors: {
        ...activeTheme.colors,
        bg: tunedColors.bg,
        text: tunedColors.text,
        cardBg: tunedColors.cardBg,
        border: tunedColors.border,
        accent: tunedColors.accent,
        accentHover: tunedColors.accent,
        ring: tunedColors.accent,
      },
    };
    const updated = saveCustomTheme(newTheme);
    setCustomThemes(updated);
    handleSelectTheme(newTheme);
    setCustomThemeName('');
    setFeedbackMessage({ text: `Saved custom theme "${name}"!`, type: 'success' });
  };

  const handleDeleteCustom = (themeId: string) => {
    const updated = deleteCustomTheme(themeId);
    setCustomThemes(updated);
    if (activeThemeId === themeId) {
      handleSelectTheme(BUILTIN_THEMES[0]);
    }
    setFeedbackMessage({ text: 'Custom theme deleted.', type: 'success' });
  };

  const handleExportJSON = () => {
    const jsonStr = exportThemeToJSON(activeTheme);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTheme.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const categories = [
    { id: 'all', label: 'All Themes' },
    { id: 'axonwall', label: 'Axonwall' },
    { id: 'solarized', label: 'Solarized' },
    { id: 'gruvbox', label: 'Gruvbox' },
    { id: 'catppuccin', label: 'Catppuccin' },
    { id: 'oled', label: 'OLED / Pure Black' },
    { id: 'dark-ambient', label: 'Dark Ambient' },
    { id: 'dark-red', label: 'Night Red' },
    { id: 'light', label: 'Light' },
    { id: 'cyber', label: 'Cyberpunk' },
    { id: 'custom', label: 'Custom' },
  ];

  const allThemes = [...BUILTIN_THEMES, ...customThemes];
  const filteredThemes = allThemes.filter((t) => {
    if (selectedCategory === 'all') return true;
    return t.category === selectedCategory;
  });

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Switch theme or customize colors"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls="theme-customizer-panel"
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-theme-card hover:bg-theme-hover text-theme-text border border-theme-border hover:border-theme-accent/50 transition cursor-pointer shadow-sm"
        title="Switch theme or customize colors"
      >
        <Palette className="w-3.5 h-3.5 text-theme-accent" />
        <span className="hidden sm:inline font-mono">{activeTheme.name}</span>
        {/* Tiny color swatch dots */}
        <div className="flex items-center -space-x-1">
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/40"
            style={{ backgroundColor: activeTheme.colors.bg }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/40"
            style={{ backgroundColor: activeTheme.colors.accent }}
          />
        </div>
      </button>

      {/* Theme Switcher Modal / Dropdown */}
      {isOpen && (
        <div
          ref={modalRef}
          id="theme-customizer-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-customizer-title"
          tabIndex={-1}
          className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-[340px] sm:w-[480px] max-h-[85vh] rounded-2xl bg-theme-card border border-theme-border shadow-2xl p-4 sm:p-5 z-50 overflow-hidden flex flex-col text-theme-text backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-theme-border">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-theme-accent/10 border border-theme-accent/20 flex items-center justify-center text-theme-accent">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h3 id="theme-customizer-title" className="text-sm font-bold text-theme-text flex items-center gap-1.5">
                  Theme Customizer
                  <span className="text-[11px] font-mono font-normal text-theme-accent bg-theme-accent/10 px-1.5 py-0.5 rounded border border-theme-accent/20">
                    20+ Palettes
                  </span>
                </h3>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close theme customizer"
              className="p-1 rounded-lg text-theme-muted hover:text-theme-text hover:bg-theme-hover transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Feedback banner */}
          {feedbackMessage && (
            <div
              role={feedbackMessage.type === 'error' ? 'alert' : 'status'}
              className={`my-2 p-2 rounded-lg text-xs flex items-center justify-between ${
                feedbackMessage.type === 'success'
                  ? 'bg-theme-accent/10 border border-theme-accent/40 text-theme-accent'
                  : 'bg-rose-950/60 border border-rose-500/40 text-rose-300'
              }`}
            >
              <span>{feedbackMessage.text}</span>
              <button
                onClick={() => setFeedbackMessage(null)}
                aria-label="Dismiss message"
                className="p-1 min-w-6 min-h-6 text-theme-muted hover:text-theme-text ml-2 text-xs"
              >
                ✕
              </button>
            </div>
          )}

          {/* Nav Tabs */}
          <div className="flex items-center gap-2 my-3 border-b border-theme-border pb-2" role="tablist" aria-label="Theme customizer sections">
            <button
              role="tab"
              id="theme-tab-btn-presets"
              aria-selected={activeTab === 'presets'}
              aria-controls="theme-tab-presets"
              onClick={() => setActiveTab('presets')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                activeTab === 'presets'
                  ? 'bg-theme-accent text-white shadow-sm'
                  : 'text-theme-muted hover:text-theme-text hover:bg-theme-hover'
              }`}
            >
              Presets & Curated
            </button>
            <button
              role="tab"
              id="theme-tab-btn-import"
              aria-selected={activeTab === 'import'}
              aria-controls="theme-tab-import"
              onClick={() => setActiveTab('import')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                activeTab === 'import'
                  ? 'bg-theme-accent text-white shadow-sm'
                  : 'text-theme-muted hover:text-theme-text hover:bg-theme-hover'
              }`}
            >
              <Globe className="w-3 h-3" /> Import Repo / File
            </button>
            <button
              role="tab"
              id="theme-tab-btn-custom"
              aria-selected={activeTab === 'custom'}
              aria-controls="theme-tab-custom"
              onClick={() => setActiveTab('custom')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                activeTab === 'custom'
                  ? 'bg-theme-accent text-white shadow-sm'
                  : 'text-theme-muted hover:text-theme-text hover:bg-theme-hover'
              }`}
            >
              <Sliders className="w-3 h-3" /> Color Tuner
            </button>
          </div>

          {/* Tab 1: Presets & Builtin Palettes */}
          {activeTab === 'presets' && (
            <div id="theme-tab-presets" role="tabpanel" aria-labelledby="theme-tab-btn-presets" className="flex-1 overflow-y-auto space-y-3 pr-1">
              {/* Category Pills */}
              <div className="flex flex-wrap gap-1 pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={selectedCategory === cat.id}
                    className={`px-2 py-1.5 rounded-md text-xs font-mono transition ${
                      selectedCategory === cat.id
                        ? 'bg-theme-accent/20 text-theme-accent border border-theme-accent/40'
                        : 'bg-theme-bg text-theme-muted border border-theme-border hover:text-theme-text'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Theme Grid */}
              <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                {filteredThemes.map((theme) => {
                  const isSelected = theme.id === activeThemeId;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => handleSelectTheme(theme)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition ${
                        isSelected
                          ? 'bg-theme-hover border-theme-accent shadow-sm ring-1 ring-theme-ring/50'
                          : 'bg-theme-bg/80 border-theme-border hover:bg-theme-hover'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* 4-Swatch Palette Block */}
                        <div
                          className="w-8 h-8 rounded-lg border flex flex-wrap overflow-hidden shrink-0 shadow-inner"
                          style={{ borderColor: theme.colors.border }}
                        >
                          <div className="w-4 h-4" style={{ backgroundColor: theme.colors.bg }} />
                          <div className="w-4 h-4" style={{ backgroundColor: theme.colors.cardBg }} />
                          <div className="w-4 h-4" style={{ backgroundColor: theme.colors.accent }} />
                          <div className="w-4 h-4" style={{ backgroundColor: theme.colors.text }} />
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-theme-text">{theme.name}</span>
                            {theme.category === 'axonwall' && (
                              <span className="px-1.5 py-0.5 rounded bg-theme-accent/10 text-[11px] font-mono text-theme-accent border border-theme-accent/30">
                                Default
                              </span>
                            )}
                            {theme.category === 'oled' && (
                              <span className="px-1.5 py-0.5 rounded bg-black text-[11px] font-mono text-theme-accent border border-theme-accent/30">
                                OLED
                              </span>
                            )}
                            {theme.category === 'custom' && (
                              <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-[11px] font-mono text-purple-300 border border-purple-500/30">
                                Custom
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-theme-muted line-clamp-1">{theme.description}</p>
                        </div>
                      </div>

                      {isSelected && <Check className="w-4 h-4 text-theme-accent shrink-0 ml-2" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: Remote Importer & File Upload */}
          {activeTab === 'import' && (
            <div id="theme-tab-import" role="tabpanel" aria-labelledby="theme-tab-btn-import" className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs">
              {/* Remote Git Repo / URL Box */}
              <div className="p-3.5 rounded-xl bg-theme-bg border border-theme-border space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-theme-text flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-theme-accent" />
                    Point to a Theme Repo or URL
                  </span>
                  <a
                    href="/docs/themes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-theme-accent hover:underline flex items-center gap-0.5"
                  >
                    Format Docs <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                <p className="text-xs text-theme-muted">
                  Enter any GitHub repository (e.g. <code className="text-theme-text">https://github.com/winnegansFake/winnegansFake</code>) or a direct URL to a <code className="text-theme-text">themes.json</code> manifest.
                </p>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={remoteUrl}
                    onChange={(e) => setRemoteUrl(e.target.value)}
                    placeholder="https://github.com/user/theme-repo or raw JSON URL"
                    aria-label="Remote theme URL or GitHub repository"
                    className="flex-1 bg-theme-card border border-theme-border rounded-lg px-2.5 py-1.5 text-xs text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-theme-accent focus:ring-2 focus:ring-theme-ring/50"
                  />
                  <button
                    onClick={handleFetchRemote}
                    disabled={remoteLoading}
                    className="px-3 py-1.5 bg-theme-accent hover:bg-theme-accent-hover disabled:opacity-50 text-white font-semibold rounded-lg transition shrink-0 flex items-center gap-1"
                  >
                    {remoteLoading ? (
                      <RefreshCw className="w-3 h-3 animate-spin" />
                    ) : (
                      <Download className="w-3 h-3" />
                    )}
                    Import
                  </button>
                </div>
              </div>

              {/* Local File Upload Box */}
              <div className="p-3.5 rounded-xl bg-theme-bg border border-theme-border space-y-2.5">
                <span className="font-bold text-theme-text flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-sky-400" />
                  Upload Theme JSON File
                </span>
                <p className="text-xs text-theme-muted">
                  Select a single theme JSON file or a multi-theme manifest from your device.
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 bg-theme-card hover:bg-theme-hover border border-dashed border-theme-border hover:border-theme-accent rounded-xl text-center text-theme-text font-medium transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Upload className="w-3.5 h-3.5 text-theme-accent" />
                  Select .json Theme File
                </button>
              </div>

              {/* Custom Themes List */}
              {customThemes.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-mono text-theme-muted uppercase tracking-wider">
                    My Custom Themes ({customThemes.length})
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {customThemes.map((ct) => (
                      <div
                        key={ct.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-theme-bg border border-theme-border text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full border border-black/40 shrink-0"
                            style={{ backgroundColor: ct.colors.accent }}
                          />
                          <span className="font-semibold text-theme-text">{ct.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleSelectTheme(ct)}
                            className="px-2 py-0.5 rounded bg-theme-accent/80 hover:bg-theme-accent-hover text-[11px] text-white font-medium"
                          >
                            Apply
                          </button>
                          <button
                            onClick={() => handleDeleteCustom(ct.id)}
                            aria-label={`Delete custom theme ${ct.name}`}
                            className="p-1 text-theme-muted hover:text-rose-400 transition"
                            title="Delete custom theme"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Color Tuner */}
          {activeTab === 'custom' && (
            <div id="theme-tab-custom" role="tabpanel" aria-labelledby="theme-tab-btn-custom" className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs">
              <div className="p-3 rounded-xl bg-theme-bg border border-theme-border space-y-3">
                <span className="font-bold text-theme-text block">Tweak Current Theme Colors</span>

                {/* Color Inputs */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label htmlFor="tune-bg" className="text-[11px] text-theme-muted font-mono">Background</label>
                    <div className="flex items-center gap-2 bg-theme-card p-1.5 rounded-lg border border-theme-border">
                      <input
                        id="tune-bg"
                        type="color"
                        value={tunedColors.bg}
                        onChange={(e) => setTunedColors({ ...tunedColors, bg: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                      />
                      <span className="font-mono text-[11px] text-theme-text">{tunedColors.bg}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="tune-accent" className="text-[11px] text-theme-muted font-mono">Accent Brand</label>
                    <div className="flex items-center gap-2 bg-theme-card p-1.5 rounded-lg border border-theme-border">
                      <input
                        id="tune-accent"
                        type="color"
                        value={tunedColors.accent}
                        onChange={(e) => setTunedColors({ ...tunedColors, accent: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                      />
                      <span className="font-mono text-[11px] text-theme-text">{tunedColors.accent}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="tune-card" className="text-[11px] text-theme-muted font-mono">Card Surface</label>
                    <div className="flex items-center gap-2 bg-theme-card p-1.5 rounded-lg border border-theme-border">
                      <input
                        id="tune-card"
                        type="color"
                        value={tunedColors.cardBg}
                        onChange={(e) => setTunedColors({ ...tunedColors, cardBg: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                      />
                      <span className="font-mono text-[11px] text-theme-text">{tunedColors.cardBg}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="tune-text" className="text-[11px] text-theme-muted font-mono">Primary Text</label>
                    <div className="flex items-center gap-2 bg-theme-card p-1.5 rounded-lg border border-theme-border">
                      <input
                        id="tune-text"
                        type="color"
                        value={tunedColors.text}
                        onChange={(e) => setTunedColors({ ...tunedColors, text: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                      />
                      <span className="font-mono text-[11px] text-theme-text">{tunedColors.text}</span>
                    </div>
                  </div>
                </div>

                {/* Name & Save */}
                <div className="pt-2 border-t border-theme-border flex gap-2">
                  <input
                    type="text"
                    value={customThemeName}
                    onChange={(e) => setCustomThemeName(e.target.value)}
                    placeholder={`Name for custom theme...`}
                    aria-label="Custom theme name"
                    className="flex-1 bg-theme-card border border-theme-border rounded-lg px-2.5 py-1.5 text-xs text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-theme-accent focus:ring-2 focus:ring-theme-ring/50"
                  />
                  <button
                    onClick={handleSaveTunedTheme}
                    className="px-3 py-1.5 bg-theme-accent hover:bg-theme-accent-hover text-white font-semibold rounded-lg transition shrink-0"
                  >
                    Save Theme
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Footer Bar: Export & Reset */}
          <div className="mt-3 pt-2.5 border-t border-theme-border flex items-center justify-between text-xs text-theme-muted">
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-1 hover:text-theme-text transition"
              title="Download active theme JSON"
            >
              <Download className="w-3 h-3 text-theme-accent" />
              <span>Export {activeTheme.name} (.json)</span>
            </button>

            <button
              onClick={() => handleSelectTheme(BUILTIN_THEMES[0])}
              className="hover:text-theme-accent transition"
            >
              Reset to Emerald Default
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
