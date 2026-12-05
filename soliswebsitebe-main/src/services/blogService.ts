import { randomUUID } from 'crypto';
import { query, execute } from '../db/pool';

export interface Blog {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    author: string;
    isPublished: boolean;
    published_at: Date;
    created_at: Date;
    updated_at: Date;
}

export const getAllBlogs = async () => {
    return query<Blog>(
        'SELECT * FROM blogs WHERE isPublished = 1 ORDER BY published_at DESC'
    );
};

export const getBlogBySlug = async (slug: string) => {
    const rows = await query<Blog>('SELECT * FROM blogs WHERE slug = ?', [slug]);
    return rows[0];
};

export const getBlogById = async (id: string) => {
    const rows = await query<Blog>('SELECT * FROM blogs WHERE id = ?', [id]);
    return rows[0];
};

export const createBlog = async (payload: {
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    coverImageUrl?: string;
    author?: string;
    isPublished?: boolean;
}) => {
    const id = randomUUID();
    await execute(
        `INSERT INTO blogs (id, title, slug, content, excerpt, coverImageUrl, author, isPublished)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            id,
            payload.title,
            payload.slug,
            payload.content,
            payload.excerpt ?? null,
            payload.coverImageUrl ?? null,
            payload.author ?? 'Solis Laminates',
            payload.isPublished ?? true,
        ]
    );
    return getBlogById(id);
};

export const updateBlog = async (
    id: string,
    payload: {
        title?: string;
        slug?: string;
        content?: string;
        excerpt?: string;
        coverImageUrl?: string;
        author?: string;
        isPublished?: boolean;
    }
) => {
    const updates: string[] = [];
    const values: any[] = [];

    if (payload.title !== undefined) {
        updates.push('title = ?');
        values.push(payload.title);
    }
    if (payload.slug !== undefined) {
        updates.push('slug = ?');
        values.push(payload.slug);
    }
    if (payload.content !== undefined) {
        updates.push('content = ?');
        values.push(payload.content);
    }
    if (payload.excerpt !== undefined) {
        updates.push('excerpt = ?');
        values.push(payload.excerpt);
    }
    if (payload.coverImageUrl !== undefined) {
        updates.push('coverImageUrl = ?');
        values.push(payload.coverImageUrl);
    }
    if (payload.author !== undefined) {
        updates.push('author = ?');
        values.push(payload.author);
    }
    if (payload.isPublished !== undefined) {
        updates.push('isPublished = ?');
        values.push(payload.isPublished);
    }

    if (updates.length === 0) return null;

    updates.push('updated_at = NOW(3)');
    values.push(id);

    const changed = await execute(`UPDATE blogs SET ${updates.join(', ')} WHERE id = ?`, values);
    return changed > 0 ? getBlogById(id) : undefined;
};

export const deleteBlog = async (id: string) => {
    const deleted = await execute('DELETE FROM blogs WHERE id = ?', [id]);
    return deleted > 0;
};
