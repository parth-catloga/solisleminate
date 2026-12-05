/**
 * Copies all data from the old PostgreSQL database into the MySQL / MariaDB
 * database set in .env (DB_HOST, DB_USER, ...).
 *
 *   PG_URL=postgresql://user:pass@host:5432/db npm run migrate:postgres-to-mysql
 *   ... npm run migrate:postgres-to-mysql -- --replace   # empty the MySQL tables first
 *
 * - Creates the tables if they don't exist (src/db/schema.ts).
 * - Stops if the MySQL tables already have data, unless --replace is given.
 * - Keeps ids, dates and URLs exactly as they are. To move files off AWS S3
 *   afterwards, run: npm run migrate:s3-to-local
 */
import { Client } from 'pg';
import { pool, query, initDb } from '../src/db/pool';

const replace = process.argv.includes('--replace');

// Parents before children, so foreign keys are satisfied.
const TABLES = [
  'users',
  'catalog_master',
  'catagories',
  'products',
  'entries',
  'blogs',
  'contact_us',
  'catalog_download_contact',
];

const toMysqlValue = (value: unknown) => {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) {
    // UTC, millisecond precision: 2025-12-18 10:43:14.978
    return value.toISOString().replace('T', ' ').replace('Z', '');
  }
  if (typeof value === 'boolean') return value ? 1 : 0;
  if (typeof value === 'object') return JSON.stringify(value); // jsonb
  return value;
};

const main = async () => {
  const pgUrl = process.env.PG_URL;
  if (!pgUrl) {
    console.error('Set PG_URL to the PostgreSQL connection string.');
    process.exit(1);
  }

  const pg = new Client({ connectionString: pgUrl });
  await pg.connect();
  await initDb(); // create MySQL tables if needed

  const mysqlColumns = async (table: string) =>
    (await query<{ COLUMN_NAME: string }>(
      `SELECT COLUMN_NAME FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?`,
      [table]
    )).map((r) => r.COLUMN_NAME);

  // Safety check: don't mix old and new data by accident.
  for (const table of TABLES) {
    const [{ count }] = await query<{ count: number }>(`SELECT COUNT(*) AS count FROM ${table}`);
    if (Number(count) > 0 && !replace) {
      console.error(
        `MySQL table "${table}" already has ${count} rows. Use --replace to empty all tables and copy again.`
      );
      process.exit(1);
    }
  }

  const conn = await pool.getConnection();
  try {
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    if (replace) {
      for (const table of [...TABLES].reverse()) await conn.query(`DELETE FROM ${table}`);
    }

    for (const table of TABLES) {
      const exists = await pg.query(`SELECT to_regclass($1) AS t`, [`public.${table}`]);
      if (!exists.rows[0].t) {
        console.log(`- ${table}: not in PostgreSQL, skipped`);
        continue;
      }
      const targetColumns = await mysqlColumns(table);
      const { rows } = await pg.query(`SELECT * FROM ${table}`);
      for (const row of rows) {
        const columns = Object.keys(row).filter((c) => targetColumns.includes(c));
        const skipped = Object.keys(row).filter((c) => !targetColumns.includes(c));
        if (skipped.length) throw new Error(`${table}: no MySQL column for ${skipped.join(', ')}`);
        await conn.query(
          `INSERT INTO ${table} (${columns.map((c) => `\`${c}\``).join(', ')}) VALUES (?)`,
          [columns.map((c) => toMysqlValue(row[c]))]
        );
      }
      console.log(`✓ ${table}: ${rows.length} rows`);
    }
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');
  } finally {
    conn.release();
  }

  // Quick check that the counts match.
  let ok = true;
  for (const table of TABLES) {
    const exists = await pg.query(`SELECT to_regclass($1) AS t`, [`public.${table}`]);
    if (!exists.rows[0].t) continue;
    const pgCount = Number((await pg.query(`SELECT COUNT(*) AS c FROM ${table}`)).rows[0].c);
    const [{ count }] = await query<{ count: number }>(`SELECT COUNT(*) AS count FROM ${table}`);
    if (pgCount !== Number(count)) {
      ok = false;
      console.error(`✗ ${table}: PostgreSQL ${pgCount} rows, MySQL ${count} rows`);
    }
  }
  console.log(ok ? '\nDone. All row counts match.' : '\nDone, but some counts differ (see above).');

  await pg.end();
  await pool.end();
  if (!ok) process.exitCode = 1;
};

main().catch(async (err) => {
  console.error('Migration failed:', err?.message || err);
  await pool.end().catch(() => {});
  process.exit(1);
});

