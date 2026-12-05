import { z } from 'zod';

/**
 * A link to an uploaded file: either a path on this server (/uploads/...)
 * or a full http(s) URL. Used for image, 360 image and brochure fields.
 */
export const fileUrl = (message = 'Invalid file URL') =>
  z
    .string()
    .trim()
    .refine((value) => {
      if (value.startsWith('/uploads/') && !value.includes('..')) return true;
      try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
      } catch {
        return false;
      }
    }, message);
