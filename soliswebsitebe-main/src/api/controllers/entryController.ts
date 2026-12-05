import { Request, Response } from 'express';
import { z } from 'zod';
import { uploadBuffer } from '../../services/storageService';
import { AuthRequest } from '../middleware/auth';
import { createEntry, deleteEntry, getEntryById, listEntries, updateEntry } from '../../services/entryService';
import { sendError, sendSuccess } from '../../utils/apiResponse';

const entrySchema = z.object({
  title: z.string().min(3),
  content: z.string().min(1),
  metadata: z.record(z.string(), z.any()).optional(),
});

export const getEntries = async (_req: Request, res: Response) => {
  const entries = await listEntries();
  return sendSuccess(res, { entries }, 'Entries fetched');
};

export const getEntry = async (req: Request, res: Response) => {
  const entry = await getEntryById(String(req.params.id));
  if (!entry) {
    return sendError(res, 404, 'Entry not found');
  }
  return sendSuccess(res, { entry }, 'Entry fetched');
};

export const createEntryHandler = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return sendError(res, 401, 'Unauthorized');
  }
  const parsed = entrySchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }
  const entry = await createEntry({
    title: parsed.data.title,
    content: parsed.data.content,
    metadata: parsed.data.metadata ?? null,
    userId: req.user.id,
  });
  return sendSuccess(res, { entry }, 'Entry created', 201);
};

export const updateEntryHandler = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return sendError(res, 401, 'Unauthorized');
  }
  const parsed = entrySchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }
  const entry = await updateEntry({
    id: String(req.params.id),
    title: parsed.data.title,
    content: parsed.data.content,
    metadata: parsed.data.metadata ?? null,
    userId: req.user.id,
  });
  if (!entry) {
    return sendError(res, 404, 'Entry not found or access denied');
  }
  return sendSuccess(res, { entry }, 'Entry updated');
};

export const deleteEntryHandler = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return sendError(res, 401, 'Unauthorized');
  }
  const deleted = await deleteEntry(String(req.params.id), req.user.id);
  if (!deleted) {
    return sendError(res, 404, 'Entry not found or access denied');
  }
  return sendSuccess(res, { id: String(req.params.id) }, 'Entry deleted');
};

export const uploadEntryCoverHandler = async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return sendError(res, 400, 'File is required');
  }

  try {
    const { url } = await uploadBuffer(req.file, 'entries/cover');
    return sendSuccess(res, { url }, 'Entry cover uploaded');
  } catch (error: any) {
    return sendError(res, 500, 'Failed to upload file', error?.message ?? error);
  }
};
