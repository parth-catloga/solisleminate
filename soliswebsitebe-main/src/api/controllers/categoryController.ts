import { Request, Response } from 'express';
import { z } from 'zod';
import {
  createCategory,
  deleteCategory,
  getCategoriesByCatalogId,
  getCategoryById,
  getAllCategories,
  updateCategory,
} from '../../services/categoryService';
import { sendError, sendSuccess } from '../../utils/apiResponse';

const categorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name must be less than 255 characters').trim(),
  CatalogID: z.string().uuid('Invalid catalog ID format'),
});

const updateCategorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name must be less than 255 characters').trim().optional(),
  CatalogID: z.string().uuid('Invalid catalog ID format').optional(),
});

export const getCategories = async (req: Request, res: Response) => {
  const catalogId = req.query.catalogId as string | undefined;
  
  if (catalogId) {
    const categories = await getCategoriesByCatalogId(catalogId);
    return sendSuccess(res, { categories }, 'Categories fetched');
  }
  
  const categories = await getAllCategories();
  return sendSuccess(res, { categories }, 'Categories fetched');
};

export const getCategory = async (req: Request, res: Response) => {
  const category = await getCategoryById(String(req.params.id));
  if (!category) {
    return sendError(res, 404, 'Category not found');
  }
  return sendSuccess(res, { category }, 'Category fetched');
};

export const createCategoryHandler = async (req: Request, res: Response) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const category = await createCategory(parsed.data.name, parsed.data.CatalogID);
  return sendSuccess(res, { category }, 'Category created', 201);
};

export const updateCategoryHandler = async (req: Request, res: Response) => {
  const parsed = updateCategorySchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const category = await updateCategory(
    String(req.params.id),
    parsed.data.name || '',
    parsed.data.CatalogID
  );
  if (!category) {
    return sendError(res, 404, 'Category not found');
  }
  return sendSuccess(res, { category }, 'Category updated');
};

export const deleteCategoryHandler = async (req: Request, res: Response) => {
  const deleted = await deleteCategory(String(req.params.id));
  if (!deleted) {
    return sendError(res, 404, 'Category not found');
  }
  return sendSuccess(res, { id: String(req.params.id) }, 'Category deleted');
};

