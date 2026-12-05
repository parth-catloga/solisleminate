import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';
import { hashPassword, verifyPassword } from '../utils/password';

export type User = {
  id: string;
  email: string;
  password: string;
  display_name: string;
  created_at: string;
};

export const findUserByEmail = async (email: string) => {
  try {
    const rows = await query<User>('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  } catch (error: any) {
    console.error('Database error in findUserByEmail:', {
      message: error?.message,
      code: error?.code,
      email,
    });
    throw error;
  }
};

export const createUser = async (payload: { email: string; password: string; displayName: string }) => {
  try {
    const passwordHash = await hashPassword(payload.password);
    const id = randomUUID();
    await execute('INSERT INTO users (id, email, password, display_name) VALUES (?, ?, ?, ?)', [
      id,
      payload.email.toLowerCase(),
      passwordHash,
      payload.displayName,
    ]);
    const rows = await query<User>('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  } catch (error: any) {
    console.error('Database error in createUser:', {
      message: error?.message,
      code: error?.code,
      email: payload.email,
    });
    throw error;
  }
};

export const validateUserCredentials = async (email: string, password: string) => {
  try {
    const user = await findUserByEmail(email);
    if (!user) return null;
    const isMatch = await verifyPassword(password, user.password);
    return isMatch ? user : null;
  } catch (error: any) {
    console.error('Database error in validateUserCredentials:', {
      message: error?.message,
      code: error?.code,
      email,
    });
    throw error;
  }
};
