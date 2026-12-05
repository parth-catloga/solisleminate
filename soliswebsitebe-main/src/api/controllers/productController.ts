import { Request, Response } from 'express';
import { z } from 'zod';
import { fileUrl } from '../../utils/fileUrl';
import {
  createProduct,
  deleteProduct,
  getProductsByCategoryId,
  getProductById,
  getAllProducts,
  updateProduct,
  getProductByCode,
  getRandomProducts,
} from '../../services/productService';

// ... (existing helper functions if any)

export const getProductByCodeHandler = async (req: Request, res: Response) => {
  const product = await getProductByCode(String(req.params.code));
  if (!product) {
    return sendError(res, 404, 'Product not found');
  }
  return sendSuccess(res, { product }, 'Product fetched');
};
import { sendError, sendSuccess } from '../../utils/apiResponse';
import { uploadBuffer } from '../../services/storageService';
import { AuthRequest } from '../middleware/auth';

const productSchema = z.object({
  ProuctName: z.string().max(500).trim().nullable().optional(),
  ProductCode: z.string().min(1, 'Product code is required').max(100).trim(),
  ProductDescription: z.string().max(2000).trim().nullable().optional(),
  catagoryId: z.string().uuid('Invalid category ID format'),
  fullSheetUrl: fileUrl('Invalid URL format').nullable().optional().or(z.literal('')),
  '360ImageUrl': fileUrl('Invalid URL format').nullable().optional().or(z.literal('')),
  thickness: z.string().max(50).trim().nullable().optional(),
  designCode: z.string().max(100).trim().nullable().optional(),
  textureAvailibility: z.string().max(255).trim().nullable().optional().or(z.literal('')),
  productSize: z.string().max(255).trim().nullable().optional().or(z.literal('')),
});

const updateProductSchema = z.object({
  ProuctName: z.string().max(500).trim().nullable().optional(),
  ProductCode: z.string().min(1).max(100).trim().optional(),
  ProductDescription: z.string().max(2000).trim().nullable().optional(),
  catagoryId: z.string().uuid('Invalid category ID format').optional(),
  fullSheetUrl: fileUrl('Invalid URL format').nullable().optional().or(z.literal('')),
  '360ImageUrl': fileUrl('Invalid URL format').nullable().optional().or(z.literal('')),
  thickness: z.string().max(50).trim().nullable().optional(),
  designCode: z.string().max(100).trim().nullable().optional(),
  textureAvailibility: z.string().max(255).trim().nullable().optional().or(z.literal('')),
  productSize: z.string().max(255).trim().nullable().optional().or(z.literal('')),
});

export const getProducts = async (req: Request, res: Response) => {
  const categoryId = req.query.categoryId as string | undefined;

  if (categoryId) {
    const products = await getProductsByCategoryId(categoryId);
    return sendSuccess(res, { products }, 'Products fetched');
  }

  const products = await getAllProducts();
  return sendSuccess(res, { products }, 'Products fetched');
};

export const getProduct = async (req: Request, res: Response) => {
  const product = await getProductById(String(req.params.id));
  if (!product) {
    return sendError(res, 404, 'Product not found');
  }
  return sendSuccess(res, { product }, 'Product fetched');
};

export const createProductHandler = async (req: Request, res: Response) => {
  const parsed = productSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const product = await createProduct({
    ProuctName: parsed.data.ProuctName ?? null,
    ProductCode: parsed.data.ProductCode,
    ProductDescription: parsed.data.ProductDescription ?? null,
    catagoryId: parsed.data.catagoryId,
    fullSheetUrl: parsed.data.fullSheetUrl || null,
    '360ImageUrl': parsed.data['360ImageUrl'] || null,
    thickness: parsed.data.thickness || null,
    designCode: parsed.data.designCode || null,
    textureAvailibility: parsed.data.textureAvailibility || null,
    productSize: parsed.data.productSize || null,
  });
  return sendSuccess(res, { product }, 'Product created', 201);
};

export const updateProductHandler = async (req: Request, res: Response) => {
  const parsed = updateProductSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const product = await updateProduct(String(req.params.id), {
    ProuctName: parsed.data.ProuctName,
    ProductCode: parsed.data.ProductCode,
    ProductDescription: parsed.data.ProductDescription,
    catagoryId: parsed.data.catagoryId,
    fullSheetUrl: parsed.data.fullSheetUrl || null,
    '360ImageUrl': parsed.data['360ImageUrl'] || null,
    thickness: parsed.data.thickness || null,
    designCode: parsed.data.designCode || null,
    textureAvailibility: parsed.data.textureAvailibility || null,
    productSize: parsed.data.productSize || null,
  });
  if (!product) {
    return sendError(res, 404, 'Product not found');
  }
  return sendSuccess(res, { product }, 'Product updated');
};

export const deleteProductHandler = async (req: Request, res: Response) => {
  const deleted = await deleteProduct(String(req.params.id));
  if (!deleted) {
    return sendError(res, 404, 'Product not found');
  }
  return sendSuccess(res, { id: String(req.params.id) }, 'Product deleted');
};

export const uploadFullSheetImage = async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return sendError(res, 400, 'File is required');
  }

  try {
    const { url } = await uploadBuffer(req.file, 'products/full-sheet');
    return sendSuccess(res, { url }, 'Full sheet image uploaded');
  } catch (error: any) {
    return sendError(res, 500, 'Failed to upload file', error?.message ?? error);
  }
};

export const upload360Image = async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return sendError(res, 400, 'File is required');
  }

  try {
    const { url } = await uploadBuffer(req.file, 'products/360');
    return sendSuccess(res, { url }, '360 image uploaded');
  } catch (error: any) {
    return sendError(res, 500, 'Failed to upload file', error?.message ?? error);
  }
};

export const getRandomProductsHandler = async (req: Request, res: Response) => {
  const products = await getRandomProducts(8);
  return sendSuccess(res, { products }, 'Random products fetched');
};

