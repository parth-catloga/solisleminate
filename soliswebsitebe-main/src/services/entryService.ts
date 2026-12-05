import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type Entry = {
  id: string;
  title: string;
  content: string;
  metadata: Record<string, unknown> | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

// metadata is stored as JSON text; turn it back into an object for the API.
const parseEntry = (row: any): Entry => {
  if (row && typeof row.metadata === 'string') {
    try {
      row.metadata = JSON.parse(row.metadata);
    } catch {
      row.metadata = null;
    }
  }
  return row;
};

const toJson = (metadata?: Record<string, unknown> | null) =>
  metadata == null ? null : JSON.stringify(metadata);

export const listEntries = async () => {
  const rows = await query('SELECT * FROM entries ORDER BY created_at DESC');
  return rows.map(parseEntry);
};

export const getEntryById = async (id: string) => {
  const rows = await query('SELECT * FROM entries WHERE id = ?', [id]);
  return rows[0] ? parseEntry(rows[0]) : undefined;
};

export const createEntry = async (payload: {
  title: string;
  content: string;
  metadata?: Record<string, unknown> | null;
  userId: string;
}) => {
  const id = randomUUID();
  await execute(
    'INSERT INTO entries (id, title, content, metadata, created_by) VALUES (?, ?, ?, ?, ?)',
    [id, payload.title, payload.content, toJson(payload.metadata), payload.userId]
  );
  return getEntryById(id);
};

export const updateEntry = async (payload: {
  id: string;
  title: string;
  content: string;
  metadata?: Record<string, unknown> | null;
  userId: string;
}) => {
  const changed = await execute(
    `UPDATE entries
     SET title = ?, content = ?, metadata = ?, updated_at = NOW(3)
     WHERE id = ? AND created_by = ?`,
    [payload.title, payload.content, toJson(payload.metadata), payload.id, payload.userId]
  );
  return changed > 0 ? getEntryById(payload.id) : undefined;
};

export const deleteEntry = async (id: string, userId: string) => {
  const deleted = await execute('DELETE FROM entries WHERE id = ? AND created_by = ?', [id, userId]);
  return deleted > 0;
};
