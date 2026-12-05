import { query } from '../db/pool';

export interface DashboardStats {
    products: number;
    catalogues: number;
    blogs: number;
    downloads: number;
}

export interface RecentData {
    recentProducts: any[];
    recentCatalogues: any[];
    recentBlogs: any[];
    recentDownloads: any[];
}

const countRows = async (table: string, label: string) => {
    try {
        const rows = await query<{ count: number | string }>(`SELECT COUNT(*) AS count FROM ${table}`);
        return Number(rows[0]?.count ?? 0);
    } catch (e) {
        console.error(`Error fetching ${label} count:`, e);
        return 0;
    }
};

const safeRows = async (label: string, sql: string) => {
    try {
        return await query(sql);
    } catch (e) {
        console.error(`Error fetching recent ${label}:`, e);
        return [];
    }
};

export const getDashboardStats = async (): Promise<DashboardStats> => {
    return {
        products: await countRows('products', 'product'),
        catalogues: await countRows('catalog_master', 'catalog'),
        blogs: await countRows('entries', 'blog'),
        downloads: await countRows('catalog_download_contact', 'download'),
    };
};

export const getRecentData = async (): Promise<RecentData> => {
    const recentProducts = await safeRows(
        'products',
        `SELECT id, ProuctName AS name, fullSheetUrl AS image FROM products
         ORDER BY created_at DESC LIMIT 4`
    );

    const recentCatalogues = await safeRows(
        'catalogues',
        `SELECT id, name, coverImageUrl AS image FROM catalog_master
         ORDER BY created_at DESC LIMIT 4`
    );

    // "Blogs" on the dashboard come from the entries table (as before).
    const recentBlogs = await safeRows(
        'blogs',
        `SELECT id, title AS name, JSON_UNQUOTE(JSON_EXTRACT(metadata, '$.coverImage')) AS image
         FROM entries ORDER BY created_at DESC LIMIT 4`
    );

    const recentDownloads = await safeRows(
        'downloads',
        `SELECT id, name, mobile AS number, email, catalog_name AS catalogName
         FROM catalog_download_contact ORDER BY created_at DESC LIMIT 4`
    );

    return { recentProducts, recentCatalogues, recentBlogs, recentDownloads };
};
