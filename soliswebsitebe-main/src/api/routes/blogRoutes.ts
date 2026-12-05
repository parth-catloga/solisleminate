import { Router } from 'express';
import {
    getBlogsHandler,
    getBlogBySlugHandler,
    getBlogByIdHandler,
    createBlogHandler,
    updateBlogHandler,
    deleteBlogHandler,
} from '../controllers/blogController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Public routes
/**
 * @swagger
 * /api/blogs:
 *   get:
 *     summary: Get all published blogs
 *     tags: [Blog]
 *     responses:
 *       200:
 *         description: List of blogs
 */
router.get('/', getBlogsHandler);

router.get('/id/:id', getBlogByIdHandler);

/**
 * @swagger
 * /api/blogs/{slug}:
 *   get:
 *     summary: Get blog by slug
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog details
 *       404:
 *         description: Blog not found
 */
router.get('/:slug', getBlogBySlugHandler);

// Protected routes (Admin only)
router.post('/', authenticate, createBlogHandler);
router.put('/:id', authenticate, updateBlogHandler);
router.delete('/:id', authenticate, deleteBlogHandler);

export default router;
