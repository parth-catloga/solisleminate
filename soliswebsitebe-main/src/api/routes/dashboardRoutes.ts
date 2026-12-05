import { Router } from 'express';
import { getDashboardAnalytics } from '../controllers/dashboardController';

const router = Router();

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get dashboard analytics and recent data
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Dashboard data
 */
router.get('/', getDashboardAnalytics);

export default router;
