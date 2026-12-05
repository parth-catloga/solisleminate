import { Request, Response } from 'express';
import { z } from 'zod';
import { createDownloadContact, getDownloadContacts, deleteDownloadContact } from '../../services/downloadService';
import { sendError, sendSuccess } from '../../utils/apiResponse';

const downloadSchema = z.object({
    name: z.string().min(1, 'Name is required').max(100).trim(),
    email: z.string().email('Invalid email').max(255).trim(),
    mobile: z.string().max(20).nullable().optional(),
    catalogName: z.string().min(1, 'Catalog name is required').max(255).trim(),
});

export const submitDownload = async (req: Request, res: Response) => {
    const parsed = downloadSchema.safeParse(req.body);
    if (!parsed.success) {
        return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
    }

    const contact = await createDownloadContact({
        name: parsed.data.name,
        email: parsed.data.email,
        mobile: parsed.data.mobile || null,
        catalogName: parsed.data.catalogName,
    });

    return sendSuccess(res, { contact }, 'Download contact saved', 201);
};

export const getDownloads = async (_req: Request, res: Response) => {
    const downloads = await getDownloadContacts();
    return sendSuccess(res, { downloads }, 'Download history fetched');
};

export const deleteDownload = async (req: Request, res: Response) => {
    const deleted = await deleteDownloadContact(String(req.params.id));
    if (!deleted) {
        return sendError(res, 404, 'Entry not found');
    }
    return sendSuccess(res, { id: String(req.params.id) }, 'Entry deleted');
};
