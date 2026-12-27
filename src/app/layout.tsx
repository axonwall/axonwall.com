import type { Metadata } from 'next';
import './globals.css';
import { RELEASE_TAG } from '@/lib/release';

export const metadata: Metadata = {
  title: 'Axonwall | Pure-Go Zero-Shell UEFI UKI Firewall & Standalone Dataplane',
  description:
    `Axonwall ${RELEASE_TAG}: Self-contained pure-Go PID 1 firewall binary, Zero-Shell UEFI Unified Kernel Image (UKI) builder, netlink nftables, WireGuard, VRRP, opt-in eBPF threat harvester, and mTLS OpenAPI v1. Flagship Ecosystem OS & Axonwall Studio: EluvixOS (eluvix.com).`,
  keywords: [
    'Axonwall',
    'Linux firewall',
    'nftables',
    'OPNsense alternative',
    'pfSense alternative',
    'open source NGFW',
    'ZFSBootMenu',
    'Btrfs Snapper',
    'OpenZFS NAS',
    'WireGuard',
    'Rosenpass post-quantum VPN',
    'BPF-LSM',
    'Coroot eBPF',
    'K3s',
    'KVM hypervisor',
    'MCP security AI',
    'Vigilante SOC',
  ],
  authors: [{ name: 'Axonwall Core Team' }],
  metadataBase: new URL('https://axonwall.com'),
  openGraph: {
    title: `Axonwall ${RELEASE_TAG} | Sovereign Linux NGFW, ZFS/Btrfs NAS, K3s, KVM & AI SOC`,
    description:
      'Replace legacy BSD firewalls. Lean Router/NGFW Core (60 modular plugins & 5 Starter Packs), line-rate Linux nftables, 60s commit-confirm rollback, ZFSBootMenu, Btrfs + Snapper & A/B Dual-Root, Minimal Edition, CO-RE BPF-LSM Ring-0 defense, Post-Quantum Rosenpass VPN, and 5 modular converged roles.',
    url: 'https://axonwall.com',
    siteName: 'Axonwall',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `Axonwall ${RELEASE_TAG} — Sovereign Linux NGFW, OpenZFS NAS, K3s, KVM & Autonomous AI SOC`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Axonwall ${RELEASE_TAG} | Sovereign Linux NGFW & Converged Security OS`,
    description:
      'Wire-speed Linux nftables, CO-RE BPF-LSM Ring-0 defense, ZFSBootMenu & Btrfs + Snapper Root, Minimal Edition, Browser K9s, 2-Host HA, KVM/LXC, K3s, and Guardrailed MCP AI.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `Axonwall ${RELEASE_TAG} — Sovereign Linux NGFW, OpenZFS NAS, K3s, KVM & Autonomous AI SOC`,
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png', sizes: '64x64' },
    ],
    shortcut: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // suppressHydrationWarning stays: the bootstrap script below mutates
  // <html> (data-theme, dark/light class, CSS variables) before React
  // hydrates, which is the sanctioned pattern for a theme script. The
  // first-paint flash itself is fixed by the script, not masked here.
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Theme bootstrap: apply the stored theme's CSS variables and
              // dark/light class BEFORE first paint so there is no flash.
              // NOTE: keep this table in sync with BUILTIN_THEMES in
              // src/lib/themes.ts (same colors, same order).
              try {
                var THEMES = {
                  'axonwall-emerald': ['#080c14','#f1f5f9','#94a3b8','#0e1526','#1e293b','#10b981','#34d399','#06b6d4','#080c14','#f1f5f9','#10b981','#064e3b','#a7f3d0',1],
                  'slate-midnight': ['#0f172a','#e2e8f0','#94a3b8','#1e293b','#334155','#38bdf8','#0ea5e9','#0284c7','#0f172a','#f8fafc','#64748b','#0369a1','#f0f9ff',1],
                  'solarized-dark': ['#002b36','#839496','#93a1a1','#073642','#073642','#2aa198','#268bd2','#b58900','#002b36','#93a1a1','#93a1a1','#073642','#93a1a1',1],
                  'solarized-light': ['#fdf6e3','#55676d','#586b71','#eee8d5','#eee8d5','#268bd2','#2aa198','#b58900','#fdf6e3','#586e75','#586b71','#eee8d5','#073642',0],
                  'solarized-amber': ['#14120e','#fef3c7','#fcd34d','#211d17','#453a29','#f59e0b','#fbbf24','#d97706','#0e0c09','#fffbeb','#b45309','#78350f','#fef3c7',1],
                  'gruvbox-dark': ['#282828','#ebdbb2','#a89984','#3c3836','#504945','#fabd2f','#fe8019','#d79921','#282828','#fbf1c7','#928374','#504945','#fbf1c7',1],
                  'gruvbox-light': ['#fbf1c7','#3c3836','#665c54','#ebdbb2','#d5c4a1','#b57614','#af3a03','#b57614','#fbf1c7','#282828','#928374','#d5c4a1','#282828',0],
                  'catppuccin-mocha': ['#1e1e2e','#cdd6f4','#a6adc8','#181825','#313244','#cba6f7','#89b4fa','#b4befe','#1e1e2e','#cdd6f4','#6c7086','#313244','#cdd6f4',1],
                  'catppuccin-macchiato': ['#24273a','#cad3f5','#a5adcb','#1e2030','#363a4f','#c6a0f6','#8aadf4','#b7bdf8','#24273a','#cad3f5','#6e738d','#363a4f','#cad3f5',1],
                  'catppuccin-frappe': ['#303446','#c6d0f5','#a5adce','#292c3c','#414559','#ca9ee6','#8caaee','#babbf1','#303446','#c6d0f5','#737994','#414559','#c6d0f5',1],
                  'catppuccin-latte': ['#eff1f5','#4c4f69','#5c5f77','#e6e9ef','#ccd0da','#7287fd','#1e66f5','#8839ef','#eff1f5','#4c4f69','#9ca0b0','#ccd0da','#4c4f69',0],
                  'obsidian-oled': ['#000000','#e2e8f0','#64748b','#09090b','#18181b','#10b981','#34d399','#059669','#000000','#f8fafc','#52525b','#1e293b','#10b981',1],
                  'obsidian-crimson': ['#000000','#c05a5a','#ba5959','#0a0202','#2a0c0c','#9a2f2f','#ba3939','#9a2f2f','#000000','#c05a5a','#ba5959','#330a0a','#b83a3a',1],
                  'dark-crimson': ['#12080a','#ffe4e6','#fda4af','#1f0d11','#3f131a','#f43f5e','#fb7185','#e11d48','#0a0405','#fff1f2','#9f1239','#881337','#ffe4e6',1],
                  'dark-ember': ['#140a05','#fed7aa','#fdba74','#231208','#431f0d','#f97316','#fb923c','#ea580c','#0d0603','#ffedd5','#9a3412','#7c2d12','#fed7aa',1],
                  'dark-burgundy': ['#130810','#fce7f3','#f472b6','#210d1c','#431437','#ec4899','#f472b6','#db2777','#0c040a','#fdf2f8','#9d174d','#831843','#fce7f3',1],
                  'neon-cyberpunk': ['#0a0518','#f0fdf4','#a78bfa','#130a2a','#2e1065','#00ffcc','#ff007f','#ff007f','#060310','#ffffff','#7c3aed','#581c87','#00ffcc',1],
                  'forest-glade': ['#05140c','#ecfdf5','#6ee7b7','#092315','#134e2a','#10b981','#34d399','#059669','#030c07','#f0fdf4','#059669','#064e3b','#d1fae5',1],
                  'daylight-pure': ['#ffffff','#0f172a','#64748b','#f8fafc','#e2e8f0','#0284c7','#0369a1','#0284c7','#ffffff','#0f172a','#94a3b8','#bae6fd','#0369a1',0],
                  'warm-parchment': ['#faf6ee','#292524','#78716c','#f3ece0','#e7dccb','#d97706','#b45309','#d97706','#faf6ee','#1c1917','#a8a29e','#fde68a','#78350f',0]
                };
                var VARS = ['--theme-bg','--theme-text','--theme-text-muted','--theme-card','--theme-border','--theme-accent','--theme-accent-hover','--theme-ring','--theme-reader-bg','--theme-reader-text','--theme-reader-coord','--theme-selection-bg','--theme-selection-text'];
                var WF = ['--wf-bg','--wf-text','--wf-text-muted','--wf-card-bg','--wf-border','--wf-accent','--wf-accent-hover','--wf-ring','--wf-reader-bg','--wf-reader-text','--wf-reader-coord','--wf-selection-bg','--wf-selection-text'];
                var HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
                var ID = /^[a-z0-9_-]{1,64}$/;
                function lookup(id) {
                  if (!id || !ID.test(id)) return null;
                  if (THEMES[id]) return [id, THEMES[id]];
                  try {
                    var customs = JSON.parse(localStorage.getItem('axonwall_custom_themes') || '[]');
                    for (var i = 0; i < customs.length; i++) {
                      var t = customs[i];
                      if (t && t.id === id && t.colors) {
                        var c = t.colors;
                        var vals = [c.bg, c.text, c.textMuted, c.cardBg, c.border, c.accent, c.accentHover, c.ring, c.readerBg || c.bg, c.readerText || c.text, c.readerCoord || c.accent, c.selectionBg, c.selectionText];
                        for (var j = 0; j < vals.length; j++) { if (!HEX.test(vals[j] || '')) return null; }
                        vals.push(t.isDark === false ? 0 : 1);
                        return [id, vals];
                      }
                    }
                  } catch (e) {}
                  return null;
                }
                var tid = null;
                var inDemo = typeof location !== 'undefined' && location.pathname.indexOf('/demo') === 0;
                if (inDemo) { try { tid = localStorage.getItem('axonwall_theme_id'); } catch (e) {} }
                var found = inDemo ? lookup(tid) : null;
                var theme = found ? found[1] : THEMES['axonwall-emerald'];
                var resolvedId = found ? found[0] : 'axonwall-emerald';
                var root = document.documentElement;
                for (var k = 0; k < VARS.length; k++) {
                  root.style.setProperty(VARS[k], theme[k]);
                  root.style.setProperty(WF[k], theme[k]);
                }
                root.style.setProperty('--theme-card-bg', theme[3]);
                if (theme[13]) { root.classList.add('dark'); root.classList.remove('light'); }
                else { root.classList.add('light'); root.classList.remove('dark'); }
                root.setAttribute('data-theme', resolvedId);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-theme-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-theme-text"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
