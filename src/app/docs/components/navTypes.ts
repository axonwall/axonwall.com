/**
 * Nav manifest types + href helper, shared by the server nav loader
 * (./nav) and the client sidebar. This module has no node imports, so
 * client components may import it freely.
 */

export interface NavEntry {
  title: string;
  slug: string;
  anchor?: string;
  badge?: string;
  status: 'live' | 'planned';
  source?: string;
}

export interface NavSection {
  title: string;
  entries: NavEntry[];
}

export interface NavManifest {
  version: number;
  sections: NavSection[];
}

/** Href for a nav entry on axonwall.com (`/docs` is the home page). */
export function siteEntryHref(entry: NavEntry): string {
  const base = entry.slug === '' ? '/docs' : `/docs/${entry.slug}`;
  return entry.anchor ? `${base}#${entry.anchor}` : base;
}
