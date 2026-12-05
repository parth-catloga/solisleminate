import dotenv from 'dotenv';
import { randomUUID } from 'crypto';
import { pool, query, execute } from '../src/db/pool';
import { hashPassword } from '../src/utils/password';

dotenv.config();

const createDummyUser = async () => {
  const email = 'demo@solislaminates.com';
  const password = 'password123';
  const displayName = 'Demo User';

  try {
    // Check if user already exists
    const existing = await query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      console.log('❌ User already exists with email:', email);
      process.exit(1);
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Insert user
    const id = randomUUID();
    await execute('INSERT INTO users (id, email, password, display_name) VALUES (?, ?, ?, ?)', [
      id,
      email.toLowerCase(),
      passwordHash,
      displayName,
    ]);
    const rows = await query('SELECT id, email, display_name, created_at FROM users WHERE id = ?', [id]);

    console.log('✅ Dummy user created successfully!');
    console.log('📧 Email:', rows[0].email);
    console.log('👤 Display Name:', rows[0].display_name);
    console.log('🔑 Password:', password);
    console.log('🆔 User ID:', rows[0].id);
    console.log('📅 Created:', rows[0].created_at);

    await pool.end();
  } catch (error) {
    console.error('❌ Error creating user:', error);
    await pool.end();
    process.exit(1);
  }
};

createDummyUser();

