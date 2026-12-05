import { Router } from 'express';
import { submitDownload, getDownloads, deleteDownload } from '../controllers/downloadController';

const router = Router();

/**
 * @swagger
 * /api/downloads:
 *   post:
 *     summary: Submit contact info for catalog download
 *     tags: [Downloads]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, catalogName]
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               mobile: { type: string }
 *               catalogName: { type: string }
 *     responses:
 *       201: { description: Saved successfully }
 */
router.post('/', submitDownload);

/**
 * @swagger
 * /api/downloads:
 *   get:
 *     summary: List download history
 *     tags: [Downloads]
 *     responses:
 *       200: { description: List of downloads }
 */
router.get('/', getDownloads);

router.delete('/:id', deleteDownload);

export default router;
