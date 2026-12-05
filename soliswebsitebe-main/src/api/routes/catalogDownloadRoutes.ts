import { Router } from 'express';
import {
  getCatalogDownloads,
  submitCatalogDownload,
  deleteCatalogDownloadHandler,
} from '../controllers/catalogDownloadController';

const router = Router();

/**
 * @swagger
 * /api/catalog-download:
 *   post:
 *     summary: Submit a catalog download request
 *     tags: [Catalog Download]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john@example.com"
 *               mobile:
 *                 type: string
 *                 nullable: true
 *                 example: "+1 555 123 4567"
 *               catalogName:
 *                 type: string
 *                 nullable: true
 *                 example: "Pastelium Collection"
 *     responses:
 *       201:
 *         description: Catalog download request submitted successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', submitCatalogDownload);

/**
 * @swagger
 * /api/catalog-download:
 *   get:
 *     summary: List catalog download submissions
 *     tags: [Catalog Download]
 *     responses:
 *       200:
 *         description: List of submissions
 */
router.get('/', getCatalogDownloads);

router.delete('/:id', deleteCatalogDownloadHandler);

export default router;

