import { Router } from 'express';
import { listContactMessages, submitContactMessage } from '../controllers/contactController';

const router = Router();

/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit a contact request
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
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
 *               message:
 *                 type: string
 *                 example: "I'm interested in bulk pricing."
 *     responses:
 *       201:
 *         description: Contact message submitted successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', submitContactMessage);

/**
 * @swagger
 * /api/contact:
 *   get:
 *     summary: List contact messages
 *     tags: [Contact]
 *     responses:
 *       200:
 *         description: List of contact messages
 */
router.get('/', listContactMessages);

export default router;

