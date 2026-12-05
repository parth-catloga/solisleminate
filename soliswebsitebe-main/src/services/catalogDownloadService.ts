import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type CatalogDownloadContact = {
  id: string;
  name: string;
  email: string;
  mobile: string | null;
  catalogName: string | null;
  created_at: string;
};

export const createCatalogDownload = async (payload: {
  name: string;
  email: string;
  mobile?: string | null;
  catalogName?: string | null;
}) => {
  const id = randomUUID();
  await execute(
    'INSERT INTO catalog_download_contact (id, name, email, mobile, catalog_name) VALUES (?, ?, ?, ?, ?)',
    [
      id,
      payload.name,
      payload.email.toLowerCase(),
      payload.mobile ?? null,
      payload.catalogName ?? null,
    ]
  );
  // Same shape as before (Postgres returned the raw row, with catalog_name).
  const rows = await query<CatalogDownloadContact>(
    'SELECT * FROM catalog_download_contact WHERE id = ?',
    [id]
  );
  return rows[0];
};

export const listCatalogDownloads = async () => {
  return query<CatalogDownloadContact>(
    'SELECT id, name, email, mobile, catalog_name AS catalogName, created_at FROM catalog_download_contact ORDER BY created_at DESC'
  );
};

export const deleteCatalogDownload = async (id: string) => {
  const deleted = await execute('DELETE FROM catalog_download_contact WHERE id = ?', [id]);
  return deleted > 0;
};
