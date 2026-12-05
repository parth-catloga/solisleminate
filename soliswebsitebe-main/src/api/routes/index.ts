import { Router } from 'express';
import authRoutes from './authRoutes';
import catalogRoutes from './catalogRoutes';
import catalogDownloadRoutes from './catalogDownloadRoutes';
import categoryRoutes from './categoryRoutes';
import downloadRoutes from './downloadRoutes';
import contactRoutes from './contactRoutes';
import entryRoutes from './entryRoutes';
import productRoutes from './productRoutes';
import dashboardRoutes from './dashboardRoutes';
import blogRoutes from './blogRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/entries', entryRoutes);
router.use('/catalog', catalogRoutes);
router.use('/catalog-download', catalogDownloadRoutes);
router.use('/categories', categoryRoutes);
router.use('/contact', contactRoutes);
router.use('/products', productRoutes);
router.use('/downloads', downloadRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/blogs', blogRoutes);

export default router;
