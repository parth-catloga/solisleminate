import { Request, Response } from 'express';
import { z } from 'zod';
import { createContactMessage, getContactMessages } from '../../services/contactService';
import { sendError, sendSuccess } from '../../utils/apiResponse';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100).trim(),
  email: z.string().email('Invalid email format').max(255).trim(),
  mobile: z
    .string()
    .regex(/^[0-9+\-\s()]{7,20}$/, 'Invalid mobile number')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .min(5, 'Message must be at least 5 characters')
    .max(5000, 'Message must be less than 5000 characters')
    .trim(),
});

export const submitContactMessage = async (req: Request, res: Response) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const contact = await createContactMessage({
    name: parsed.data.name,
    email: parsed.data.email,
    mobile: parsed.data.mobile || null,
    message: parsed.data.message,
  });

  return sendSuccess(res, { contact }, 'Contact message submitted', 201);
};

export const listContactMessages = async (_req: Request, res: Response) => {
  const contacts = await getContactMessages();
  return sendSuccess(res, { contacts }, 'Contact messages fetched');
};

