/// <reference types="multer" />
import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';
import { env } from '../config/env';

// Uploaded files are stored on this server's disk, under UPLOAD_DIR,
// and served by Express at /uploads (see server.ts).
export const UPLOAD_URL_PREFIX = '/uploads';
export const uploadRoot = path.resolve(process.cwd(), env.UPLOAD_DIR);

const buildObjectKey = (folder: string, originalName: string) => {
  // Keep only safe characters so the name works as a file path and a URL.
  const cleanName = path
    .basename(originalName)
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9._-]/g, '');
  return `${folder.replace(/^\/+|\/+$/g, '')}/${Date.now()}-${randomUUID()}-${cleanName}`;
};

export const uploadBuffer = async (file: Express.Multer.File, folder: string) => {
  if (!file) {
    throw new Error('File is required');
  }

  const key = buildObjectKey(folder, file.originalname);
  const filePath = path.join(uploadRoot, key);

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, file.buffer);

  // Stored as a path relative to the site (e.g. /uploads/products/360/...),
  // so it keeps working if the domain changes.
  const url = `${UPLOAD_URL_PREFIX}/${key}`;

  return { url, key };
};
