
import { Request, Response } from 'express';
import { z } from 'zod';
import { fileUrl } from '../../utils/fileUrl';
import { isDuplicateError } from '../../db/pool';
import {
    getAllBlogs,
    getBlogBySlug,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog,
} from '../../services/blogService';
import { sendError, sendSuccess } from '../../utils/apiResponse';

const blogSchema = z.object({
    title: z.string().min(1).trim(),
    slug: z.string().min(1).trim().regex(/^[a-z0-9-]+$/, 'Slug must be kebab-case'),
    content: z.string().min(1),
    excerpt: z.string().optional(),
    coverImageUrl: fileUrl().optional().or(z.literal('')),
    author: z.string().optional(),
    isPublished: z.boolean().optional(),
});

const updateBlogSchema = blogSchema.partial();

export const getBlogsHandler = async (req: Request, res: Response) => {
    try {
        const blogs = await getAllBlogs();
        return sendSuccess(res, { blogs }, 'Blogs fetched successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to fetch blogs', error);
    }
};

export const getBlogBySlugHandler = async (req: Request, res: Response) => {
    try {
        const blog = await getBlogBySlug(String(req.params.slug));
        if (!blog) {
            return sendError(res, 404, 'Blog not found');
        }
        return sendSuccess(res, { blog }, 'Blog fetched successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to fetch blog', error);
    }
};

export const getBlogByIdHandler = async (req: Request, res: Response) => {
    try {
        const blog = await getBlogById(String(req.params.id));
        if (!blog) {
            return sendError(res, 404, 'Blog not found');
        }
        return sendSuccess(res, { blog }, 'Blog fetched successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to fetch blog', error);
    }
};

export const createBlogHandler = async (req: Request, res: Response) => {
    try {
        const parsed = blogSchema.safeParse(req.body);
        if (!parsed.success) {
            return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
        }
        const blog = await createBlog(parsed.data);
        return sendSuccess(res, { blog }, 'Blog created successfully', 201);
    } catch (error: any) {
        if (isDuplicateError(error)) { // slug already used
            return sendError(res, 409, 'Slug already exists');
        }
        return sendError(res, 500, 'Failed to create blog', error);
    }
};

export const updateBlogHandler = async (req: Request, res: Response) => {
    try {
        const parsed = updateBlogSchema.safeParse(req.body);
        if (!parsed.success) {
            return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
        }
        const blog = await updateBlog(String(req.params.id), parsed.data);
        if (!blog) {
            return sendError(res, 404, 'Blog not found');
        }
        return sendSuccess(res, { blog }, 'Blog updated successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to update blog', error);
    }
};

export const deleteBlogHandler = async (req: Request, res: Response) => {
    try {
        const success = await deleteBlog(String(req.params.id));
        if (!success) {
            return sendError(res, 404, 'Blog not found');
        }
        return sendSuccess(res, { id: String(req.params.id) }, 'Blog deleted successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to delete blog', error);
    }
};
