import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type DownloadContact = {
    id: string;
    name: string;
    email: string;
    mobile: string | null;
    catalogName: string;
    created_at: string;
};

// The column is catalog_name; it is returned as catalogName.
// (The old Postgres code wrote to a "catalogName" column that does not exist.)
const SELECT_COLUMNS = 'id, name, email, mobile, catalog_name AS catalogName, created_at';

export const createDownloadContact = async (payload: {
    name: string;
    email: string;
    mobile?: string | null;
    catalogName: string;
}) => {
    const id = randomUUID();
    await execute(
        'INSERT INTO catalog_download_contact (id, name, email, mobile, catalog_name) VALUES (?, ?, ?, ?, ?)',
        [id, payload.name, payload.email.toLowerCase(), payload.mobile ?? null, payload.catalogName]
    );
    const rows = await query<DownloadContact>(
        `SELECT ${SELECT_COLUMNS} FROM catalog_download_contact WHERE id = ?`,
        [id]
    );
    return rows[0];
};

export const getDownloadContacts = async () => {
    return query<DownloadContact>(
        `SELECT ${SELECT_COLUMNS} FROM catalog_download_contact ORDER BY created_at DESC`
    );
};

export const deleteDownloadContact = async (id: string) => {
    const deleted = await execute('DELETE FROM catalog_download_contact WHERE id = ?', [id]);
    return deleted > 0;
};
