import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type CatalogMaster = {
  id: string;
  name: string;
  brochureUrl?: string | null;
  coverImageUrl?: string | null;
  created_at: string;
  updated_at: string;
};

export const getAllCatalogs = async () => {
  return query<CatalogMaster>('SELECT * FROM catalog_master ORDER BY created_at DESC');
};

export const getCatalogById = async (id: string) => {
  const rows = await query<CatalogMaster>('SELECT * FROM catalog_master WHERE id = ?', [id]);
  return rows[0];
};

export const getCatalogByName = async (name: string) => {
  // LIKE is case-insensitive with the utf8mb4_unicode_ci collation (same as ILIKE before)
  const rows = await query<CatalogMaster>(
    'SELECT * FROM catalog_master WHERE name LIKE ?',
    [name]
  );
  // If multiple, return the first one.
  return rows[0];
};

export const createCatalog = async (payload: { name: string; brochureUrl?: string | null; coverImageUrl?: string | null }) => {
  const id = randomUUID();
  await execute(
    `INSERT INTO catalog_master (id, name, brochureUrl, coverImageUrl)
     VALUES (?, ?, ?, ?)`,
    [id, payload.name, payload.brochureUrl ?? null, payload.coverImageUrl ?? null]
  );
  return getCatalogById(id);
};

export const updateCatalog = async (id: string, payload: { name?: string; brochureUrl?: string | null; coverImageUrl?: string | null }) => {
  const updates: string[] = [];
  const values: any[] = [];

  if (payload.name !== undefined) {
    updates.push('name = ?');
    values.push(payload.name);
  }
  if (payload.brochureUrl !== undefined) {
    updates.push('brochureUrl = ?');
    values.push(payload.brochureUrl);
  }
  if (payload.coverImageUrl !== undefined) {
    updates.push('coverImageUrl = ?');
    values.push(payload.coverImageUrl);
  }

  if (updates.length === 0) {
    return null;
  }

  updates.push('updated_at = NOW(3)');
  values.push(id);

  const changed = await execute(
    `UPDATE catalog_master SET ${updates.join(', ')} WHERE id = ?`,
    values
  );
  return changed > 0 ? getCatalogById(id) : undefined;
};

export const deleteCatalog = async (id: string) => {
  const deleted = await execute('DELETE FROM catalog_master WHERE id = ?', [id]);
  return deleted > 0;
};
