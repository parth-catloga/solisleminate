import { Request, Response } from 'express';
import { z } from 'zod';
import {
  createCatalogDownload,
  listCatalogDownloads,
  deleteCatalogDownload,
} from '../../services/catalogDownloadService';
import { getCatalogByName } from '../../services/catalogService';
import { sendError, sendSuccess } from '../../utils/apiResponse';

const catalogDownloadSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  email: z.string().email().max(255).trim(),
  mobile: z
    .string()
    .regex(/^[0-9+\-\s()]{7,20}$/, 'Invalid mobile number')
    .optional()
    .or(z.literal('')),
  catalogName: z.string().max(255).trim().optional().or(z.literal('')),
});

export const submitCatalogDownload = async (req: Request, res: Response) => {
  const parsed = catalogDownloadSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const download = await createCatalogDownload({
    name: parsed.data.name,
    email: parsed.data.email,
    mobile: parsed.data.mobile || null,
    catalogName: parsed.data.catalogName || null,
  });

  let fileUrl = null;
  if (parsed.data.catalogName) {
    const catalog = await getCatalogByName(parsed.data.catalogName);
    if (catalog) {
      fileUrl = catalog.brochureUrl;
    }
  }

  return sendSuccess(res, { download, fileUrl }, 'Catalog download submitted', 201);
};

export const getCatalogDownloads = async (_req: Request, res: Response) => {
  const downloads = await listCatalogDownloads();
  return sendSuccess(res, { downloads }, 'Catalog downloads fetched');
};

export const deleteCatalogDownloadHandler = async (req: Request, res: Response) => {
  const deleted = await deleteCatalogDownload(String(req.params.id));
  if (!deleted) {
    return sendError(res, 404, 'Entry not found');
  }
  return sendSuccess(res, { id: String(req.params.id) }, 'Entry deleted');
};

