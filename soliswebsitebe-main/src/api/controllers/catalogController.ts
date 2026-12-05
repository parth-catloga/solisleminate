import { Request, Response } from 'express';
import { z } from 'zod';
import { fileUrl } from '../../utils/fileUrl';
import {
  createCatalog,
  deleteCatalog,
  getCatalogById,
  getAllCatalogs,
  updateCatalog,
} from '../../services/catalogService';
import { sendError, sendSuccess } from '../../utils/apiResponse';
import { uploadBuffer } from '../../services/storageService';
import { AuthRequest } from '../middleware/auth';

const catalogSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name must be less than 255 characters').trim(),
  brochureUrl: fileUrl('Invalid URL').nullable().optional().or(z.literal('')),
  coverImageUrl: fileUrl('Invalid URL').nullable().optional().or(z.literal('')),
});

const updateCatalogSchema = z.object({
  name: z.string().min(1).max(255).trim().optional(),
  brochureUrl: fileUrl().nullable().optional().or(z.literal('')),
  coverImageUrl: fileUrl().nullable().optional().or(z.literal('')),
});

export const getCatalogs = async (_req: Request, res: Response) => {
  const catalogs = await getAllCatalogs();
  return sendSuccess(res, { catalogs }, 'Catalogs fetched');
};

export const getCatalog = async (req: Request, res: Response) => {
  const catalog = await getCatalogById(String(req.params.id));
  if (!catalog) {
    return sendError(res, 404, 'Catalog not found');
  }
  return sendSuccess(res, { catalog }, 'Catalog fetched');
};

export const createCatalogHandler = async (req: Request, res: Response) => {
  const parsed = catalogSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const catalog = await createCatalog({
    name: parsed.data.name,
    brochureUrl: parsed.data.brochureUrl || null,
    coverImageUrl: parsed.data.coverImageUrl || null
  });
  return sendSuccess(res, { catalog }, 'Catalog created', 201);
};

export const updateCatalogHandler = async (req: Request, res: Response) => {
  const parsed = updateCatalogSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const catalog = await updateCatalog(String(req.params.id), {
    name: parsed.data.name,
    brochureUrl: parsed.data.brochureUrl || null,
    coverImageUrl: parsed.data.coverImageUrl || null
  });
  if (!catalog) {
    return sendError(res, 404, 'Catalog not found');
  }
  return sendSuccess(res, { catalog }, 'Catalog updated');
};

export const deleteCatalogHandler = async (req: Request, res: Response) => {
  const deleted = await deleteCatalog(String(req.params.id));
  if (!deleted) {
    return sendError(res, 404, 'Catalog not found');
  }
  return sendSuccess(res, { id: String(req.params.id) }, 'Catalog deleted');
};

export const uploadCoverImage = async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return sendError(res, 400, 'File is required');
  }

  try {
    const { url } = await uploadBuffer(req.file, 'catalogs/covers');
    return sendSuccess(res, { url }, 'Cover image uploaded');
  } catch (error: any) {
    return sendError(res, 500, 'Failed to upload file', error?.message ?? error);
  }
};

export const uploadBrochure = async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return sendError(res, 400, 'File is required');
  }

  try {
    const { url } = await uploadBuffer(req.file, 'catalogs/brochures');
    return sendSuccess(res, { url }, 'Brochure uploaded');
  } catch (error: any) {
    return sendError(res, 500, 'Failed to upload file', error?.message ?? error);
  }
};

