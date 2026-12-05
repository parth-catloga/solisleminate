import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type Category = {
  id: string;
  name: string;
  CatalogID: string;
  created_at: string | null;
  updated_at: string | null;
};

// MySQL puts NULLs last when sorting DESC (same as "NULLS LAST" before).
export const getAllCategories = async () => {
  return query<Category>('SELECT * FROM catagories ORDER BY created_at DESC');
};

export const getCategoryById = async (id: string) => {
  const rows = await query<Category>('SELECT * FROM catagories WHERE id = ?', [id]);
  return rows[0];
};

export const getCategoriesByCatalogId = async (catalogId: string) => {
  return query<Category>(
    'SELECT * FROM catagories WHERE CatalogID = ? ORDER BY created_at DESC',
    [catalogId]
  );
};

export const createCategory = async (name: string, catalogId: string) => {
  const id = randomUUID();
  await execute('INSERT INTO catagories (id, name, CatalogID) VALUES (?, ?, ?)', [
    id,
    name,
    catalogId,
  ]);
  return getCategoryById(id);
};

export const updateCategory = async (id: string, name: string, catalogId?: string) => {
  const changed = catalogId
    ? await execute(
        'UPDATE catagories SET name = ?, CatalogID = ?, updated_at = NOW(3) WHERE id = ?',
        [name, catalogId, id]
      )
    : await execute('UPDATE catagories SET name = ?, updated_at = NOW(3) WHERE id = ?', [
        name,
        id,
      ]);
  return changed > 0 ? getCategoryById(id) : undefined;
};

export const deleteCategory = async (id: string) => {
  const deleted = await execute('DELETE FROM catagories WHERE id = ?', [id]);
  return deleted > 0;
};
