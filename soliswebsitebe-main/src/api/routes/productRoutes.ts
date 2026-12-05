import { Router } from 'express';
import {
  createProductHandler,
  deleteProductHandler,
  getProduct,
  getProducts,
  updateProductHandler,
  upload360Image,
  uploadFullSheetImage,
  getProductByCodeHandler,
  getRandomProductsHandler,
} from '../controllers/productController';
import { upload } from '../middleware/upload';

const router = Router();

// ... (other routes)

/**
 * @swagger
 * /api/products/random:
 *   get:
 *     summary: Get random products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of random products
 */
router.get('/random', getRandomProductsHandler);

/**
 * @swagger
 * /api/products/code/{code}:
 *   get:
 *     summary: Get product by Product Code or Design Code
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *         description: Product Code or Design Code
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Product not found
 */
router.get('/code/:code', getProductByCodeHandler);

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products or filter by category ID
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter products by category ID
 *     responses:
 *       200:
 *         description: List of products
 */
router.get('/', getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Product not found
 */
router.get('/:id', getProduct);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ProductCode
 *               - catagoryId
 *             properties:
 *               ProuctName:
 *                 type: string
 *                 nullable: true
 *                 example: "Premium Laminate Sheet"
 *               ProductCode:
 *                 type: string
 *                 example: "PL-001"
 *               ProductDescription:
 *                 type: string
 *                 nullable: true
 *                 example: "High quality laminate sheet"
 *               catagoryId:
 *                 type: string
 *                 format: uuid
 *               fullSheetUrl:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *                 example: "https://example.com/image.jpg"
 *               "360ImageUrl":
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *                 example: "https://example.com/360.jpg"
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', createProductHandler);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ProuctName:
 *                 type: string
 *                 nullable: true
 *               ProductCode:
 *                 type: string
 *               ProductDescription:
 *                 type: string
 *                 nullable: true
 *               catagoryId:
 *                 type: string
 *                 format: uuid
 *               fullSheetUrl:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               "360ImageUrl":
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       404:
 *         description: Product not found
 */
router.put('/:id', updateProductHandler);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       204:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */
router.delete('/:id', deleteProductHandler);

/**
 * @swagger
 * /api/products/upload/full-sheet:
 *   post:
 *     summary: Upload a full sheet image to S3
 *     tags: [Products]
 *     requestBody:
 *       required: true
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
 *         description: File uploaded successfully
 *       400:
 *         description: Missing or invalid file
 *       500:
 *         description: Upload failed
 */
router.post('/upload/full-sheet', upload.single('file'), uploadFullSheetImage);

/**
 * @swagger
 * /api/products/upload/360-image:
 *   post:
 *     summary: Upload a 360° image to S3
 *     tags: [Products]
 *     requestBody:
 *       required: true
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
 *         description: File uploaded successfully
 *       400:
 *         description: Missing or invalid file
 *       500:
 *         description: Upload failed
 */
router.post('/upload/360-image', upload.single('file'), upload360Image);

export default router;

