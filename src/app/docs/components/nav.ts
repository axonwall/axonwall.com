/**
 * nav.yaml loader: the sidebar manifest in the docs submodule is the
 * single source for docs navigation (sections, order, anchors, badges).
 *
 * Read at build time by the server-side docs layout. The docs site reads
 * the same file from its own repo root; the two sidebars cannot drift.
 *
 * Server-only: imports node:fs / node:path / yaml. Client components
 * must never import this module — the nav types and the href helper live
 * in ./navTypes (no node imports) for that reason.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import type { NavManifest } from './navTypes';

let cached: NavManifest | null = null;

export function loadDocsNav(): NavManifest {
  if (cached) return cached;
  const file = path.join(process.cwd(), 'docs', 'nav.yaml');
  const manifest = parse(fs.readFileSync(file, 'utf8')) as NavManifest;
  cached = manifest;
  return manifest;
}
