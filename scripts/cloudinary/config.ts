import fs from 'node:fs';
import path from 'node:path';
import { v2 as cloudinary } from 'cloudinary';

export const REPO_ROOT = process.cwd();

/** Mandatory Cloudinary account & isolation constants for Khmer Map Book */
export const REQUIRED_CLOUD_NAME = 'df3cyznc';
export const PORTFOLIO_PARENT_FOLDER = 'portfolio';
export const PROJECT_NAMESPACE = 'khmer-map-book';
export const ASSET_PREFIX = 'kmb-';
export const RESERVED_PORTFOLIO_NAMESPACE = 'portfolio/khmer-map-book';

export const INVENTORY_JSON_PATH = path.resolve(REPO_ROOT, 'docs/CLOUDINARY_ASSET_INVENTORY.json');
export const INVENTORY_MD_PATH = path.resolve(REPO_ROOT, 'docs/CLOUDINARY_ASSET_INVENTORY.md');
export const MANIFEST_JSON_PATH = path.resolve(REPO_ROOT, 'src/data/generated/cloudinary-manifest.json');
export const RUNTIME_MAP_JSON_PATH = path.resolve(
  REPO_ROOT,
  'src/data/generated/cloudinary-runtime-map.json',
);
export const CHECKPOINT_JSON_PATH = path.resolve(
  REPO_ROOT,
  'scripts/cloudinary/.upload-checkpoint.json',
);

export const ALLOWED_OPEN_LICENSE_REGEX =
  /^(cc0|public domain|cc[- ]?by(?:[- ]?sa)?(?:\s+\d\.\d)?|gfdl)/i;
export const DISALLOWED_LICENSE_REGEX =
  /(non-commercial|\bnc\b|no-derivatives|\bnd\b|all rights reserved|dev-evaluation-only|restricted|unknown|unspecified)/i;

export interface CloudinaryEnvConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  loadedFrom: string[];
}

/**
 * Safely parse local .env files (.env.local takes priority over .env)
 * without overwriting already-exported process.env values and without
 * ever logging secret values.
 */
export function loadLocalEnvFiles(rootDir = REPO_ROOT): string[] {
  const loadedFrom: string[] = [];
  const candidates = ['.env.local', '.env'];

  for (const filename of candidates) {
    const filePath = path.join(rootDir, filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf-8');
    loadedFrom.push(filename);

    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
      if (process.env[key] && process.env[key]!.length > 0) continue;

      let value = trimmed.slice(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  }

  return loadedFrom;
}

/**
 * Validate Cloudinary environment credentials and configure the official SDK.
 * Never returns or prints the API secret to stdout/stderr.
 */
export function configureCloudinary(): CloudinaryEnvConfig {
  const loadedFrom = loadLocalEnvFiles();
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME ?? '').trim();
  const apiKey = (process.env.CLOUDINARY_API_KEY ?? '').trim();
  const apiSecret = (process.env.CLOUDINARY_API_SECRET ?? '').trim();

  const missing: string[] = [];
  if (!cloudName) missing.push('CLOUDINARY_CLOUD_NAME');
  if (!apiKey) missing.push('CLOUDINARY_API_KEY');
  if (!apiSecret) missing.push('CLOUDINARY_API_SECRET');

  if (missing.length > 0) {
    throw new Error(
      `Missing required Cloudinary environment variable(s): ${missing.join(', ')}. ` +
        `Configure them in the Git-ignored .env.local file (never use VITE_* variables).`,
    );
  }

  if (cloudName !== REQUIRED_CLOUD_NAME) {
    throw new Error(
      `CLOUDINARY_CLOUD_NAME mismatch: expected "${REQUIRED_CLOUD_NAME}", ` +
        `got "${cloudName}". Aborting to protect unrelated Cloudinary accounts.`,
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return { cloudName, apiKey, apiSecret, loadedFrom };
}

/**
 * Redact credentials from any error message before printing.
 */
export function redactSecrets(input: string): string {
  let out = input;
  const secrets = [process.env.CLOUDINARY_API_SECRET, process.env.CLOUDINARY_API_KEY].filter(
    (s): s is string => Boolean(s && s.length >= 6),
  );
  for (const secret of secrets) {
    out = out.split(secret).join('[REDACTED]');
  }
  return out;
}

/**
 * Strictly verify that a folder and public ID respect Khmer Map Book's
 * root-level application namespace isolation (`khmer-map-book/`) and `kmb-` naming convention,
 * while strictly protecting the `portfolio/` namespace (including `portfolio/khmer-map-book/`
 * reserved for portfolio showcase media and all sibling portfolio projects).
 */
export function assertValidKmbAssetTarget(assetFolder: string, publicId: string, assetName: string) {
  if (
    assetFolder === PORTFOLIO_PARENT_FOLDER ||
    assetFolder.startsWith(`${PORTFOLIO_PARENT_FOLDER}/`) ||
    publicId.startsWith(`${PORTFOLIO_PARENT_FOLDER}/`)
  ) {
    throw new Error(
      `Namespace isolation violation: "${assetFolder}" targets the protected "${PORTFOLIO_PARENT_FOLDER}/" namespace ` +
        `("${RESERVED_PORTFOLIO_NAMESPACE}/" is reserved exclusively for future portfolio showcase media).`,
    );
  }
  if (!assetFolder.startsWith(`${PROJECT_NAMESPACE}/`)) {
    throw new Error(
      `Namespace violation: asset_folder "${assetFolder}" must be under "${PROJECT_NAMESPACE}/".`,
    );
  }
  if (!assetName.startsWith(ASSET_PREFIX)) {
    throw new Error(`Naming violation: asset name "${assetName}" must start with "${ASSET_PREFIX}".`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(assetName)) {
    throw new Error(
      `Naming violation: asset name "${assetName}" must be lowercase ASCII kebab-case.`,
    );
  }
  const expectedPublicId = `${assetFolder}/${assetName}`;
  if (publicId !== expectedPublicId) {
    throw new Error(
      `Public ID mismatch: expected "${expectedPublicId}", received "${publicId}".`,
    );
  }
}

export function isLicenseApprovedForMigration(license: string | null | undefined): boolean {
  if (!license) return false;
  const trimmed = license.trim();
  if (!trimmed) return false;
  if (DISALLOWED_LICENSE_REGEX.test(trimmed)) return false;
  return ALLOWED_OPEN_LICENSE_REGEX.test(trimmed);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

export function formatMbDecimal(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(2)} MB`;
}

export function atomicWriteJson(filePath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmpPath, `${JSON.stringify(data, null, 2)}\n`, 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

export async function detectFolderMode(): Promise<'dynamic' | 'fixed' | 'unknown'> {
  try {
    const cfg = (await cloudinary.api.config({ settings: true })) as {
      settings?: { folder_mode?: string };
    };
    const mode = cfg?.settings?.folder_mode;
    if (mode === 'dynamic' || mode === 'fixed') return mode;
    return 'unknown';
  } catch {
    return 'unknown';
  }
}

export { cloudinary };
