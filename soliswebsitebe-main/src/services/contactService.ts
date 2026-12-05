import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  mobile: string | null;
  message: string;
  created_at: string;
};

export const createContactMessage = async (payload: {
  name: string;
  email: string;
  mobile?: string | null;
  message: string;
}) => {
  const id = randomUUID();
  await execute(
    'INSERT INTO contact_us (id, name, email, mobile, message) VALUES (?, ?, ?, ?, ?)',
    [id, payload.name, payload.email.toLowerCase(), payload.mobile ?? null, payload.message]
  );
  const rows = await query<ContactMessage>('SELECT * FROM contact_us WHERE id = ?', [id]);
  return rows[0];
};

export const getContactMessages = async () => {
  return query<ContactMessage>('SELECT * FROM contact_us ORDER BY created_at DESC');
};
