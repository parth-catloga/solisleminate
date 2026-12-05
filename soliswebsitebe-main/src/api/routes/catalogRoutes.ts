import { Router } from 'express';
import { upload } from '../middleware/upload';
import {
  createCatalogHandler,
  deleteCatalogHandler,
  getCatalog,
  getCatalogs,
  updateCatalogHandler,
  uploadCoverImage,
  uploadBrochure
} from '../controllers/catalogController';

const router = Router();

/**
 * @swagger
 * /api/catalog:
 *   get:
 *     summary: Get all catalogs
 *     tags: [Catalog]
 *     responses:
 *       200:
 *         description: List of all catalogs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 catalogs:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Catalog'
 */
router.get('/', getCatalogs);

/**
 * @swagger
 * /api/catalog/upload/cover:
 *   post:
 *     summary: Upload catalog cover image
 *     tags: [Catalog]
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Upload successful
 */
router.post('/upload/cover', upload.single('file'), uploadCoverImage);

/**
 * @swagger
 * /api/catalog/upload/brochure:
 *   post:
 *     summary: Upload catalog brochure (PDF)
 *     tags: [Catalog]
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Upload successful
 */
router.post('/upload/brochure', upload.single('file'), uploadBrochure);

/**
 * @swagger
 * /api/catalog/{id}:
 *   get:
 *     summary: Get catalog by ID
 *     tags: [Catalog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Catalog ID
 *     responses:
 *       200:
 *         description: Catalog details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 catalog:
 *                   $ref: '#/components/schemas/Catalog'
 *       404:
 *         description: Catalog not found
 */
router.get('/:id', getCatalog);

/**
 * @swagger
 * /api/catalog:
 *   post:
 *     summary: Create a new catalog
 *     tags: [Catalog]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Product Catalog 2024"
 *     responses:
 *       201:
 *         description: Catalog created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 catalog:
 *                   $ref: '#/components/schemas/Catalog'
 *       400:
 *         description: Invalid input
 */
router.post('/', createCatalogHandler);

/**
 * @swagger
 * /api/catalog/{id}:
 *   put:
 *     summary: Update catalog
 *     tags: [Catalog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Catalog ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Catalog Name"
 *     responses:
 *       200:
 *         description: Catalog updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 catalog:
 *                   $ref: '#/components/schemas/Catalog'
 *       404:
 *         description: Catalog not found
 *       400:
 *         description: Invalid input
 */
router.put('/:id', updateCatalogHandler);

/**
 * @swagger
 * /api/catalog/{id}:
 *   delete:
 *     summary: Delete catalog
 *     tags: [Catalog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Catalog ID
 *     responses:
 *       204:
 *         description: Catalog deleted successfully
 *       404:
 *         description: Catalog not found
 */
router.delete('/:id', deleteCatalogHandler);

export default router;
