// Database tables, written for MariaDB 10.4+ (Hostinger) and MySQL 8+.
// Run on startup with CREATE TABLE IF NOT EXISTS, and also written into the
// .sql import file by scripts/postgres-to-mysql.ts.
//
// Notes:
// - ids are UUID strings (CHAR(36)) generated in the code with crypto.randomUUID().
// - Times are stored in UTC (the connection uses time_zone '+00:00').
// - Column names keep their original spelling (e.g. ProuctName, catagories)
//   because the website reads them under those names.

const TABLE_OPTIONS = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';

export const schemaStatements: string[] = [
  `CREATE TABLE IF NOT EXISTS users (
    id CHAR(36) NOT NULL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    display_name VARCHAR(255) NOT NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS entries (
    id CHAR(36) NOT NULL PRIMARY KEY,
    title TEXT NOT NULL,
    content LONGTEXT NOT NULL,
    metadata LONGTEXT NULL,
    created_by CHAR(36) NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    CONSTRAINT entries_created_by_fkey FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS catalog_master (
    id CHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brochureUrl TEXT NULL,
    coverImageUrl TEXT NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS contact_us (
    id CHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(255) NULL,
    message TEXT NOT NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS catalog_download_contact (
    id CHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(255) NULL,
    catalog_name VARCHAR(255) NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS catagories (
    id CHAR(36) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    CatalogID CHAR(36) NOT NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    CONSTRAINT catagories_CatalogID_fkey FOREIGN KEY (CatalogID) REFERENCES catalog_master(id) ON DELETE CASCADE
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS products (
    id CHAR(36) NOT NULL PRIMARY KEY,
    ProuctName VARCHAR(255) NULL,
    ProductCode VARCHAR(100) NOT NULL,
    ProductDescription TEXT NULL,
    catagoryId CHAR(36) NOT NULL,
    fullSheetUrl TEXT NULL,
    \`360ImageUrl\` TEXT NULL,
    thickness TEXT NULL,
    designCode TEXT NULL,
    textureAvailibility TEXT NULL,
    productSize TEXT NULL,
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX products_code_idx (ProductCode),
    CONSTRAINT products_catagoryId_fkey FOREIGN KEY (catagoryId) REFERENCES catagories(id) ON DELETE CASCADE
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS blogs (
    id CHAR(36) NOT NULL PRIMARY KEY,
    title TEXT NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    content LONGTEXT NOT NULL,
    excerpt TEXT NULL,
    coverImageUrl TEXT NULL,
    author VARCHAR(255) NULL DEFAULT 'Solis Laminates',
    isPublished TINYINT(1) NULL DEFAULT 1,
    published_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    created_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ${TABLE_OPTIONS}`,
];
