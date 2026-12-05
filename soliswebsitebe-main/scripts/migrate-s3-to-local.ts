/**
 * One-time move of existing files from AWS S3 to this server's upload folder.
 *
 * For every S3 URL stored in the database it downloads the file into UPLOAD_DIR
 * (same folder structure as in S3) and rewrites the URL to /uploads/<path>.
 * Safe to run again: rows already pointing at /uploads are skipped, and files
 * already downloaded are not fetched twice.
 *
 *   npm run migrate:s3-to-local            # download + update database
 *   npm run migrate:s3-to-local -- --dry-run   # only list what would change
 *
 * Back up the database before running it on the live site.
 */
import { promises as fs, createWriteStream } from 'fs';
import path from 'path';
import { Readable } from 'stream';
import { pipeline } from 'stream/promises';
import { pool, query, execute } from '../src/db/pool';
import { uploadRoot, UPLOAD_URL_PREFIX } from '../src/services/storageService';

const dryRun = process.argv.includes('--dry-run');

const COLUMNS: { table: string; column: string }[] = [
  { table: 'products', column: 'fullSheetUrl' },
  { table: 'products', column: '360ImageUrl' },
  { table: 'catalog_master', column: 'coverImageUrl' },
  { table: 'catalog_master', column: 'brochureUrl' },
  { table: 'blogs', column: 'coverImageUrl' },
];

// Works for both S3 URL styles:
//   https://s3.<region>.amazonaws.com/<bucket>/<key>   (path style)
//   https://<bucket>.s3.<region>.amazonaws.com/<key>   (bucket subdomain)
const s3KeyFromUrl = (raw: string): string | null => {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (!url.hostname.endsWith('amazonaws.com')) return null;
  const parts = decodeURIComponent(url.pathname).split('/').filter(Boolean);
  const pathStyle = url.hostname.startsWith('s3.') || url.hostname.startsWith('s3-');
  const keyParts = pathStyle ? parts.slice(1) : parts;
  if (keyParts.length === 0 || keyParts.some((p) => p === '..')) return null;
  return keyParts.join('/');
};

const download = async (url: string, dest: string) => {
  try {
    await fs.access(dest);
    return 'exists';
  } catch {
    /* not downloaded yet */
  }
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const tmp = `${dest}.part`;
  await pipeline(Readable.fromWeb(res.body as any), createWriteStream(tmp));
  await fs.rename(tmp, dest);
  return 'downloaded';
};

const main = async () => {
  console.log(`Upload folder: ${uploadRoot}${dryRun ? '  (dry run)' : ''}`);
  let moved = 0;
  const failed: string[] = [];

  for (const { table, column } of COLUMNS) {
    const rows = await query<{ id: string; url: string }>(
      `SELECT id, \`${column}\` AS url FROM ${table} WHERE \`${column}\` LIKE '%amazonaws.com%'`
    );
    for (const row of rows) {
      const key = s3KeyFromUrl(row.url);
      if (!key) {
        failed.push(`${table}.${column} ${row.id}: cannot read URL ${row.url}`);
        continue;
      }
      const newUrl = `${UPLOAD_URL_PREFIX}/${key}`;
      if (dryRun) {
        console.log(`${table}.${column}: ${row.url}\n   -> ${newUrl}`);
        continue;
      }
      try {
        const result = await download(row.url, path.join(uploadRoot, key));
        await execute(`UPDATE ${table} SET \`${column}\` = ? WHERE id = ?`, [newUrl, row.id]);
        moved++;
        console.log(`✓ ${result.padEnd(10)} ${table}.${column} -> ${newUrl}`);
      } catch (err: any) {
        failed.push(`${table}.${column} ${row.id}: ${row.url} (${err.message})`);
      }
    }
  }

  // entries keep their cover image inside the JSON metadata: {"coverImage": "<url>"}
  const entries = await query<{ id: string; metadata: string | null }>(
    `SELECT id, metadata FROM entries WHERE metadata LIKE '%amazonaws.com%'`
  );
  for (const entry of entries) {
    let metadata: Record<string, unknown>;
    try {
      metadata = JSON.parse(entry.metadata || '{}');
    } catch {
      failed.push(`entries.metadata ${entry.id}: not valid JSON`);
      continue;
    }
    const url = metadata.coverImage;
    const key = typeof url === 'string' ? s3KeyFromUrl(url) : null;
    if (!key) {
      failed.push(`entries.metadata ${entry.id}: cannot read coverImage`);
      continue;
    }
    const newUrl = `${UPLOAD_URL_PREFIX}/${key}`;
    if (dryRun) {
      console.log(`entries.metadata.coverImage: ${url}\n   -> ${newUrl}`);
      continue;
    }
    try {
      const result = await download(url as string, path.join(uploadRoot, key));
      metadata.coverImage = newUrl;
      await execute('UPDATE entries SET metadata = ? WHERE id = ?', [JSON.stringify(metadata), entry.id]);
      moved++;
      console.log(`✓ ${result.padEnd(10)} entries.metadata.coverImage -> ${newUrl}`);
    } catch (err: any) {
      failed.push(`entries.metadata ${entry.id}: ${url} (${err.message})`);
    }
  }

  console.log(`\nDone. ${moved} URLs moved to ${UPLOAD_URL_PREFIX}.`);
  if (failed.length) {
    console.log(`${failed.length} failed (left unchanged, run again to retry):`);
    failed.forEach((f) => console.log('  ✗ ' + f));
    process.exitCode = 1;
  }
  await pool.end();
};

main();
