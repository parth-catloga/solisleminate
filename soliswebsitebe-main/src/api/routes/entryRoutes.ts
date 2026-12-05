import { Router } from 'express';
import {
  createEntryHandler,
  deleteEntryHandler,
  getEntries,
  getEntry,
  updateEntryHandler,
  uploadEntryCoverHandler,
} from '../controllers/entryController';
import { upload } from '../middleware/upload';

const router = Router();

router.get('/', getEntries);
router.get('/:id', getEntry);
router.post('/', createEntryHandler);
router.put('/:id', updateEntryHandler);
router.delete('/:id', deleteEntryHandler);
router.post('/upload/cover', upload.single('file'), uploadEntryCoverHandler);

export default router;
