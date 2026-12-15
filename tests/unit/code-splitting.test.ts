import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const DIST_INDEX = path.join(ROOT, 'dist', 'index.html');
const DIST_ASSETS = path.join(ROOT, 'dist', 'assets');
const PKG_JSON = path.join(ROOT, 'package.json');

describe('Stage H1 — Code-Splitting & Dependency Hygiene', () => {
  it('does not retain unused motion dependency in package.json', () => {
    const pkg = JSON.parse(fs.readFileSync(PKG_JSON, 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    expect(pkg.dependencies?.motion).toBeUndefined();
    expect(pkg.devDependencies?.motion).toBeUndefined();
  });

  it('keeps App.tsx free of static AtlasLayout import and GlobalSearch free of static search corpus import', () => {
    const appSrc = fs.readFileSync(path.join(ROOT, 'src', 'app', 'App.tsx'), 'utf8');
    expect(appSrc).not.toMatch(/import\s*\{\s*AtlasLayout\s*\}\s*from\s*['"]@\/layouts\/AtlasLayout['"]/);
    expect(appSrc).toMatch(/lazy\(\s*\(\)\s*=>\s*import\(['"]@\/layouts\/AtlasLayout['"]\)/);

    const searchSrc = fs.readFileSync(
      path.join(ROOT, 'src', 'features', 'search', 'GlobalSearch.tsx'),
      'utf8',
    );
    expect(searchSrc).not.toMatch(/import\s*\{[^}]*searchAtlas[^}]*\}\s*from\s*['"]@\/services\/search['"]/);
    expect(searchSrc).toMatch(/import\(['"]@\/services\/search['"]\)/);
  });

  it('prevents heavy map, Three.js, charting, and Dexie chunks from being preloaded in dist/index.html', () => {
    if (!fs.existsSync(DIST_INDEX) || !fs.existsSync(DIST_ASSETS)) {
      return;
    }

    const html = fs.readFileSync(DIST_INDEX, 'utf8');
    const preloads = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map(
      (m) => m[1],
    );
    const forbiddenPattern =
      /(vendor-map|maplibre|vendor-three|OrbitControls|HeritageModelViewer|PanoramaViewer|vendor-charts|generateCategoricalChart|dexie|import-wrapper)/i;

    for (const href of preloads) {
      expect(href).not.toMatch(forbiddenPattern);
    }

    const entryMatch = html.match(/<script[^>]+type="module"[^>]+src="\/assets\/([^"]+\.js)"/);
    expect(entryMatch?.[1]).toBeTruthy();

    const entrySource = fs.readFileSync(path.join(DIST_ASSETS, entryMatch![1]), 'utf8');
    const staticImports = [...entrySource.matchAll(/from"\.\/([^"]+\.js)"/g)].map((m) => m[1]);
    for (const imp of staticImports) {
      expect(imp).not.toMatch(forbiddenPattern);
    }
  });
});
