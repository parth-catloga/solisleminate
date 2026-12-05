import mysql from 'mysql2/promise';
import type { ResultSetHeader } from 'mysql2';
import { env } from '../config/env';
import { schemaStatements } from './schema';

// MySQL / MariaDB connection pool (Hostinger shared hosting uses MariaDB).
export const pool = mysql.createPool({
  ...(env.DB_SOCKET
    ? { socketPath: env.DB_SOCKET }
    : { host: env.DB_HOST, port: Number(env.DB_PORT) }),
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  charset: 'utf8mb4',
  timezone: 'Z', // read and write dates as UTC
  connectionLimit: 10,
  waitForConnections: true,
  connectTimeout: 10_000,
  // TINYINT(1) columns (e.g. blogs.isPublished) come back as true/false, like before.
  typeCast: (field, next) => {
    if (field.type === 'TINY' && field.length === 1) {
      const value = field.string();
      return value === null ? null : value === '1';
    }
    return next();
  },
});

// Make NOW() / CURRENT_TIMESTAMP use UTC on every connection.
pool.pool.on('connection', (connection) => {
  connection.query("SET time_zone = '+00:00'");
});

/** Run a SELECT and get the rows. Use ? placeholders. */
export const query = async <T = any>(sql: string, params: unknown[] = []): Promise<T[]> => {
  const [rows] = await pool.query(sql, params);
  return rows as T[];
};

/** Run an INSERT / UPDATE / DELETE and get the number of affected rows. */
export const execute = async (sql: string, params: unknown[] = []): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(sql, params);
  return result.affectedRows;
};

/** True when a query failed because a UNIQUE value already exists. */
export const isDuplicateError = (error: any) =>
  error?.code === 'ER_DUP_ENTRY' || error?.errno === 1062;

export const initDb = async () => {
  try {
    await pool.query('SELECT 1');
    console.log('✅ Database connection successful');
  } catch (error: any) {
    console.error('❌ Database connection test failed:', {
      message: error?.message,
      code: error?.code,
    });
    throw new Error(
      `Database connection failed: ${error?.message || 'Unknown error'}. ` +
        'Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME in .env.'
    );
  }

  try {
    for (const statement of schemaStatements) {
      await pool.query(statement);
    }
  } catch (error: any) {
    console.error('❌ Database schema initialization failed:', {
      message: error?.message,
      code: error?.code,
    });
    throw new Error(`Database schema initialization failed: ${error?.message || 'Unknown error'}`);
  }
};
