import React from 'react';
import Link from 'next/link';
import {
  Palette,
  Sparkles,
  Upload,
  Globe,
  Download,
  FolderGit2,
  CheckCircle2,
  Layers,
  Code2,
  Sliders,
  ExternalLink,
  Shield,
} from 'lucide-react';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { RELEASE_TAG } from '@/lib/release';

export const metadata = {
  title: 'Theme Customization & Repositories | Axonwall Documentation',
  description:
    'Comprehensive guide for authoring custom themes, hosting multi-theme Git repositories, and importing color palettes in Axonwall and Winnegans.',
};

export default function ThemesDocumentationPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-4 border-b border-[var(--theme-border)]/80 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30 text-[var(--theme-accent-hover)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent-hover)]" />
          Theming &amp; Ecosystem • {RELEASE_TAG}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--theme-text)] tracking-tight">
          Theme Customization &amp; Repository Ecosystem
        </h1>
        <p className="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Axonwall features an extensible, token-driven theming architecture supporting over 20 curated Web Console palettes—including canonical Solarized, Gruvbox, Catppuccin, and pure OLED black—plus a branded <code className="text-[var(--theme-accent-hover)] font-mono">axonwall</code> Plymouth graphical boot splash and hardware-level ZFSBootMenu UEFI splash and ANSI boot-console theming via <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-zbm-theme</code>. Learn how to create custom palettes, publish multi-theme Git repositories, import community themes with 1-click, and brand your appliance boot environment.
        </p>
      </div>

      {/* Architecture & Engine */}
      <section id="architecture" className="space-y-6">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Palette className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Token-Based Theme Engine
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          The Axonwall theme engine dynamically computes and injects standard CSS custom properties into <code className="text-[var(--theme-text)] font-mono">document.documentElement</code> and the body element. This allows instantaneous theme switching with zero page reload and zero layout shift.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <span className="font-bold text-[var(--theme-accent-hover)]">Zero-Flash Hydration</span>
            <p className="text-[var(--theme-text-muted)]">An early inline hydration script reads the user&apos;s stored preference from <code className="text-[var(--theme-text)]">localStorage</code> before paint, eliminating white-flash transients.</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <span className="font-bold text-sky-400">Winnegans Cross-Compatibility</span>
            <p className="text-[var(--theme-text-muted)]">Dual-emits both Axonwall tokens (<code className="text-[var(--theme-text)]">--theme-*</code>) and Winnegans reading tokens (<code className="text-[var(--theme-text)]">--wf-*</code>) for interoperability across web apps.</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <span className="font-bold text-purple-400">Dynamic Live Tuner</span>
            <p className="text-[var(--theme-text-muted)]">Users can tweak hex values in real time through the in-app Theme Switcher and save them as persistent custom palettes.</p>
          </div>
        </div>

        {/* Tokens Reference Table */}
        <div className="pt-2">
          <h3 className="text-sm font-semibold text-[var(--theme-text)] uppercase tracking-wider mb-3">Core Theme Color Tokens</h3>
          <div tabIndex={0} role="region" aria-label="Scrollable table" className="overflow-x-auto rounded-xl border border-[var(--theme-border)]">
            <table className="w-full text-left text-xs font-mono">
              <caption className="sr-only">Core theme color tokens and their UI roles</caption>
              <thead className="bg-[var(--theme-bg)] text-[var(--theme-text-muted)] border-b border-[var(--theme-border)]">
                <tr>
                  <th scope="col" className="py-2.5 px-4">Token Name</th>
                  <th scope="col" className="py-2.5 px-4">CSS Custom Property</th>
                  <th scope="col" className="py-2.5 px-4">UI Role & Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]/60 text-[var(--theme-text)]">
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.bg</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-bg, --wf-bg</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Primary page viewport background</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.cardBg</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-card, --wf-card-bg</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Surface layer, card container, sidebar, and modals</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.border</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-border, --wf-border</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Dividers, card outlines, table borders, and inputs</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.text</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-text, --wf-text</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Primary headline and body typography</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.textMuted</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-text-muted</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Secondary labels, metadata, and timestamps</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.accent</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-accent, --wf-accent</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Action buttons, primary links, active badges, and highlights</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-[var(--theme-accent-hover)]">colors.ring</td>
                  <td className="py-2.5 px-4 text-[var(--theme-text-muted)]">--theme-ring, --wf-ring</td>
                  <td className="py-2.5 px-4 font-sans text-[var(--theme-text-muted)]">Focus indicators and neon ambient glow effects</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Creating Custom Themes */}
      <section id="creating-themes" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Code2 className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Authoring a Custom Theme
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          A custom theme is a standalone JSON file adhering to the <code className="text-[var(--theme-text)] font-mono">AxonwallTheme</code> specification. You can create a file from scratch, modify an existing preset, or export directly from the in-app Theme Switcher.
        </p>

        <div className="space-y-2">
          <span className="text-xs font-mono text-[var(--theme-text-muted)] uppercase">Example: tactical-nord.json</span>
          <CodeBlock
            code={`{
  "$schema": "https://axonwall.com/schemas/theme.json",
  "id": "tactical-nord",
  "name": "Tactical Nord",
  "description": "Arctic polar night palette with aurora teal and frost blue accents",
  "category": "dark-ambient",
  "isDark": true,
  "author": "Axonwall Community",
  "version": "1.0.0",
  "colors": {
    "bg": "#2e3440",
    "text": "#eceff4",
    "textMuted": "#d8dee9",
    "cardBg": "#3b4252",
    "border": "#4c566a",
    "accent": "#88c0d0",
    "accentHover": "#81a1c1",
    "ring": "#88c0d0",
    "readerBg": "#2e3440",
    "readerText": "#eceff4",
    "readerCoord": "#81a1c1",
    "selectionBg": "#434c5e",
    "selectionText": "#eceff4"
  }
}`}
            language="json"
          />
        </div>

        <Callout type="tip" title="Testing Your Theme Locally">
          Open the in-app <strong>Theme Switcher</strong> in the top navigation bar, navigate to the <strong>Import Repo / File</strong> tab, and click <strong>Select .json Theme File</strong>. Your theme will be validated, applied instantly, and stored in your browser&apos;s local storage.
        </Callout>
      </section>

      {/* Building a Theme Repository */}
      <section id="theme-repositories" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <FolderGit2 className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Building a Multi-Theme Repository
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          You can publish a collection of themes in a standard Git repository (such as GitHub, GitLab, or any public Git host). When users paste your repository URL into the Theme Switcher, Axonwall fetches your catalog index and imports all themes in one click.
        </p>

        <div className="space-y-2">
          <span className="text-xs font-mono text-[var(--theme-text-muted)] uppercase">Recommended Repository Structure</span>
          <CodeBlock
            code={`my-theme-pack/
├── themes.json             # Root catalog manifest (Required for 1-click import)
├── README.md               # Theme descriptions, screenshots, and instructions
├── previews/               # Optional PNG/SVG palette swatch previews
│   ├── tactical-nord.png
│   └── tokyo-night.png
└── themes/                 # Optional individual theme files
    ├── tactical-nord.json
    └── tokyo-night.json`}
            language="bash"
          />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono text-[var(--theme-text-muted)] uppercase">Catalog Manifest Specification (themes.json)</span>
          <CodeBlock
            code={`{
  "$schema": "https://axonwall.com/schemas/theme-manifest.json",
  "name": "Nordic Security Themes",
  "version": "1.0.0",
  "description": "High-visibility Arctic and nocturnal security themes for Axonwall",
  "homepage": "https://github.com/my-org/my-theme-pack",
  "author": "Security Ops Team",
  "themes": [
    {
      "id": "tactical-nord",
      "name": "Tactical Nord",
      "description": "Arctic polar night palette with frost teal accents",
      "category": "dark-ambient",
      "isDark": true,
      "colors": {
        "bg": "#2e3440",
        "text": "#eceff4",
        "textMuted": "#d8dee9",
        "cardBg": "#3b4252",
        "border": "#4c566a",
        "accent": "#88c0d0",
        "accentHover": "#81a1c1",
        "ring": "#88c0d0",
        "selectionBg": "#434c5e",
        "selectionText": "#eceff4"
      }
    },
    {
      "id": "aurora-green",
      "name": "Aurora Borealis",
      "description": "Deep spruce black with radiant polar aurora emerald",
      "category": "cyber",
      "isDark": true,
      "colors": {
        "bg": "#0a1410",
        "text": "#e6fffa",
        "textMuted": "#68d391",
        "cardBg": "#122820",
        "border": "#1c3d31",
        "accent": "#38a169",
        "accentHover": "#48bb78",
        "ring": "#38a169",
        "selectionBg": "#1c4532",
        "selectionText": "#f0fff4"
      }
    }
  ]
}`}
            language="json"
          />
        </div>

        <Callout type="info" title="Automatic GitHub Resolution">
          When a user pastes a GitHub repository URL (such as <code className="text-[var(--theme-text)]">https://github.com/my-org/my-theme-pack</code>), Axonwall automatically resolves the URL to raw GitHub content at <code className="text-[var(--theme-text)]">main/themes.json</code> (falling back to <code className="text-[var(--theme-text)]">main/theme.json</code> if a single theme is hosted).
        </Callout>
      </section>

      {/* Importing Themes */}
      <section id="importing" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Download className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Importing & Managing Themes
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Both the Axonwall documentation website and the Web Console application embed the identical Theme Switcher. Users have three seamless ways to manage their palettes:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[var(--theme-text)]">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--theme-text)] font-bold text-sm">
              <Upload className="w-4 h-4 text-[var(--theme-accent-hover)]" />
              1. Local JSON Upload
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Click <strong>Select .json Theme File</strong> in the Theme Switcher. Drop any theme or manifest file to import instantly into browser memory.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--theme-text)] font-bold text-sm">
              <Globe className="w-4 h-4 text-sky-400" />
              2. Remote Repo URL
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Paste any GitHub repository or raw CDN URL into the remote field. The client validates the schema and loads the entire palette collection.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--theme-text)] font-bold text-sm">
              <Sliders className="w-4 h-4 text-purple-400" />
              3. In-App Color Tuner
            </div>
            <p className="text-[var(--theme-text-muted)] leading-relaxed">
              Adjust background, card, border, text, and accent colors in the <strong>Color Tuner</strong> tab, give your new palette a name, and save it as a custom theme.
            </p>
          </div>
        </div>
      </section>

      {/* WinnegansFake Compatibility */}
      <section id="winnegans-compatibility" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-[var(--theme-accent-hover)]" /> WinnegansFake Cross-Ecosystem Compatibility
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Axonwall shares its underlying theme specification with the <a href="https://github.com/winnegansFake/winnegansFake" target="_blank" rel="noopener noreferrer" className="text-[var(--theme-accent-hover)] hover:underline inline-flex items-center gap-1 font-semibold">Winnegans Research Project <ExternalLink className="w-3 h-3" /></a>. Themes authored for Winnegans automatically work in Axonwall, and vice versa.
        </p>

        <Callout type="tip" title="Access All 19 Winnegans Palettes">
          All 19 official Winnegans themes—including <strong>Ethan Schoonover&apos;s Solarized Dark and Light</strong>, <strong>Pavel Pertsev&apos;s Gruvbox</strong>, <strong>Catppuccin (Mocha, Macchiato, Frappé, Latte)</strong>, <strong>Obsidian OLED</strong>, and <strong>Crimson Midnight</strong>—are built directly into Axonwall out-of-the-box.
        </Callout>
      </section>

      {/* ZFSBootMenu Boot-Screen Theming */}
      <section id="zbm-boot-theming" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Layers className="w-6 h-6 text-[var(--theme-accent-hover)]" /> ZFSBootMenu UEFI Splash &amp; Boot-Screen Theming
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          Beyond the browser-based Web Console, Axonwall {RELEASE_TAG} ships <code className="text-[var(--theme-accent-hover)] font-mono">axonwall-zbm-theme</code> to customize the physical/KVM early-boot environment on ZFS installations. It renders a branded 24-bit UEFI <code className="text-[var(--theme-text)] font-mono">.splash</code> BMP image into the ZFSBootMenu v3.1.0 Unified Kernel Image (UKI), configures high-DPI Linux framebuffer console fonts (Terminus / Lat15), applies tactical 16-color ANSI kernel VT palettes, and automatically synchronizes the rebuilt EFI binary across mirrored EFI System Partitions (<code className="text-[var(--theme-text)] font-mono">/boot/efi</code> and <code className="text-[var(--theme-text)] font-mono">/boot/efi-mirror</code>).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[var(--theme-card)] border border-cyan-500/30 space-y-1">
            <span className="font-mono font-bold text-cyan-400">cyber-cyan</span>
            <p className="text-[var(--theme-text-muted)]">Default Axonwall deep-navy &amp; electric cyan tactical HUD</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-accent)]/30 space-y-1">
            <span className="font-mono font-bold text-[var(--theme-accent-hover)]">emerald-ops</span>
            <p className="text-[var(--theme-text-muted)]">Phosphor emerald NOC/SOC high-contrast terminal</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--theme-card)] border border-amber-500/30 space-y-1">
            <span className="font-mono font-bold text-amber-400">amber-tactical</span>
            <p className="text-[var(--theme-text-muted)]">Warm amber CRT night-vision rack console palette</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--theme-card)] border border-rose-500/30 space-y-1">
            <span className="font-mono font-bold text-rose-400">crimson-soc</span>
            <p className="text-[var(--theme-text-muted)]">Obsidian black &amp; crimson red-team / Vault alert styling</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1">
            <span className="font-mono font-bold text-[var(--theme-text)]">mono-stealth</span>
            <p className="text-[var(--theme-text-muted)]">Minimalist monochrome grayscale for low-light colocation cages</p>
          </div>
        </div>

        <CodeBlock
          code={`# List built-in ZFSBootMenu boot-screen palettes and active font/splash status
sudo axonwall-zbm-theme list

# Apply a tactical boot palette, embed UEFI .splash BMP, rebuild ZBM UKI, and sync mirrored ESPs
sudo axonwall-zbm-theme apply emerald-ops --font ter-v24b

# Inspect ZFSBootMenu boot environments & snapshot rollback integration
sudo axonwallctl zbm status`}
          language="bash"
        />

        <Callout type="info" title="ZFSBootMenu Boot Environments & Rollback">
          For full details on ZFSBootMenu v3.1.0 boot environment cloning, pre-update ZFS snapshot rollback, and mirrored EFI System Partition redundancy, see the{' '}
          <Link href="/docs/installer-raid-zfs" className="text-[var(--theme-accent-hover)] hover:underline font-semibold">
            Hardware Installer, RAID &amp; ZFS Boot Environments
          </Link>{' '}
          documentation.
        </Callout>
      </section>

      {/* Plymouth Branded Boot Splash */}
      <section id="plymouth-boot-splash" className="space-y-6 pt-6 border-t border-[var(--theme-border)]/80">
        <h2 className="text-2xl font-bold text-[var(--theme-text)] flex items-center gap-2">
          <Shield className="w-6 h-6 text-[var(--theme-accent-hover)]" /> Branded Plymouth Boot Splash (<code className="text-[var(--theme-accent-hover)] font-mono">axonwall</code>)
        </h2>
        <p className="text-sm text-[var(--theme-text)] leading-relaxed">
          From early initramfs handoff right up to the local appliance console (<code className="text-[var(--theme-text)] font-mono">axonwall-console</code>), Debian-based Axonwall appliances, live ISOs, and cloud images display the custom <code className="text-[var(--theme-accent-hover)] font-mono">axonwall</code> Plymouth theme installed under <code className="text-[var(--theme-text)] font-mono">/usr/share/plymouth/themes/axonwall</code>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <span className="font-bold text-[var(--theme-accent-hover)]">Fortified Crest &amp; 50 Hz Pulse</span>
            <p className="text-[var(--theme-text-muted)]">Renders the Axonwall neural shield mounted on a fortified obsidian brick wall with crossed battle axes in front and a 50 Hz emerald-cyan breathing glow behind the core emblem.</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <span className="font-bold text-sky-400">LUKS2 Passphrase &amp; FSCK Progress</span>
            <p className="text-[var(--theme-text-muted)]">Replaces plain text prompts with a dark emerald-bordered passphrase input dialog, status telemetry (including firstboot provisioning), and interactive <kbd className="px-1.5 py-0.5 rounded bg-[var(--theme-border)] text-[var(--theme-text)] font-mono">Esc</kbd> live kernel/systemd log toggling.</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-1.5">
            <span className="font-bold text-purple-400">Serial Console Coexistence</span>
            <p className="text-[var(--theme-text-muted)]">Boots with <code className="text-[var(--theme-text)] font-mono">plymouth.ignore-serial-consoles</code> and <code className="text-[var(--theme-text)] font-mono">console=ttyS0,115200 console=tty0</code> so graphical VGA/EFI displays remain active even when an IPMI/SOL serial port is attached.</p>
          </div>
        </div>

        <CodeBlock
          code={`# Verify installed Plymouth themes and active default theme
plymouth-set-default-theme --list
plymouth-set-default-theme

# Re-apply the branded Axonwall splash theme and regenerate initramfs across installed kernels
sudo plymouth-set-default-theme axonwall -R`}
          language="bash"
        />

        <Callout type="tip" title="Toggle Live Boot Logs Any Time">
          Press <kbd className="px-1.5 py-0.5 rounded bg-[var(--theme-border)] text-[var(--theme-text)] font-mono text-xs">Esc</kbd> during graphical startup to switch seamlessly between the branded Plymouth splash and verbose systemd/kernel boot logs—or select the explicit <strong>Serial Console</strong> entry in GRUB/ISOLINUX to boot with <code className="text-[var(--theme-text)] font-mono text-xs">nosplash plymouth.enable=0</code>.
        </Callout>
      </section>
    </div>
  );
}
