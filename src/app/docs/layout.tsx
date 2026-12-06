import { loadDocsNav } from './components/nav';
import { DocsLayoutShell } from './components/DocsLayoutShell';

/**
 * Docs layout (server component). Loads the sidebar manifest from the
 * docs submodule's nav.yaml at build time and passes it as a plain prop
 * to the client shell. The shell and sidebar stay client components for
 * the drawer/search interactivity, but neither imports the server-side
 * nav loader — the data crosses the boundary as props only.
 */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const nav = loadDocsNav();
  return <DocsLayoutShell nav={nav}>{children}</DocsLayoutShell>;
}
