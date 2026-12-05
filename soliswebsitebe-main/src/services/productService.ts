import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export type Product = {
  id: string;
  ProuctName: string | null;
  ProductCode: string;
  ProductDescription: string | null;
  catagoryId: string;
  fullSheetUrl: string | null;
  '360ImageUrl'?: string | null;
  thickness?: string | null;
  designCode?: string | null;
  textureAvailibility?: string | null;
  productSize?: string | null;
  created_at: string | null;
  updated_at: string | null;
};

type ProductFields = Omit<Product, 'id' | 'created_at' | 'updated_at'>;

// Columns that can be set when creating or updating a product.
// `360ImageUrl` starts with a digit, so it is always written in backticks.
const EDITABLE_COLUMNS: (keyof ProductFields)[] = [
  'ProuctName',
  'ProductCode',
  'ProductDescription',
  'catagoryId',
  'fullSheetUrl',
  '360ImageUrl',
  'thickness',
  'designCode',
  'textureAvailibility',
  'productSize',
];

// MySQL puts NULLs last when sorting DESC (same as "NULLS LAST" before).
export const getAllProducts = async () => {
  return query<Product>('SELECT * FROM products ORDER BY created_at DESC');
};

export const getProductById = async (id: string) => {
  const rows = await query<Product>('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0];
};

export const getProductsByCategoryId = async (categoryId: string) => {
  return query<Product>(
    'SELECT * FROM products WHERE catagoryId = ? ORDER BY created_at DESC',
    [categoryId]
  );
};

export const createProduct = async (payload: {
  ProuctName?: string | null;
  ProductCode: string;
  ProductDescription?: string | null;
  catagoryId: string;
  fullSheetUrl?: string | null;
  '360ImageUrl'?: string | null;
  thickness?: string | null;
  designCode?: string | null;
  textureAvailibility?: string | null;
  productSize?: string | null;
}) => {
  const id = randomUUID();
  const columns = EDITABLE_COLUMNS.map((c) => `\`${c}\``).join(', ');
  const placeholders = EDITABLE_COLUMNS.map(() => '?').join(', ');
  await execute(
    `INSERT INTO products (id, ${columns}) VALUES (?, ${placeholders})`,
    [id, ...EDITABLE_COLUMNS.map((c) => (payload as any)[c] ?? null)]
  );
  return getProductById(id);
};

export const updateProduct = async (
  id: string,
  payload: {
    ProuctName?: string | null;
    ProductCode?: string;
    ProductDescription?: string | null;
    catagoryId?: string;
    fullSheetUrl?: string | null;
    '360ImageUrl'?: string | null;
    thickness?: string | null;
    designCode?: string | null;
    textureAvailibility?: string | null;
    productSize?: string | null;
  }
) => {
  const updates: string[] = [];
  const values: any[] = [];

  for (const column of EDITABLE_COLUMNS) {
    const value = (payload as any)[column];
    if (value !== undefined) {
      updates.push(`\`${column}\` = ?`);
      values.push(value);
    }
  }

  if (updates.length === 0) {
    return null;
  }

  updates.push('updated_at = NOW(3)');
  values.push(id);

  const changed = await execute(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`, values);
  return changed > 0 ? getProductById(id) : undefined;
};

export const deleteProduct = async (id: string) => {
  const deleted = await execute('DELETE FROM products WHERE id = ?', [id]);
  return deleted > 0;
};

export const getProductByCode = async (code: string) => {
  const rows = await query<Product>('SELECT * FROM products WHERE ProductCode = ?', [code]);
  return rows[0];
};

export const getRandomProducts = async (limit: number = 8) => {
  return query<Product>('SELECT * FROM products ORDER BY RAND() LIMIT ?', [Number(limit)]);
};
