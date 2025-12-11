import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db';
import { Category, Todo, ApiResponse } from '../types';
import {
  validateCreateCategory,
  validateUpdateCategory,
  sanitizeCreateCategory,
  sanitizeUpdateCategory,
} from '../utils/validation';

const router = Router();

// GET /api/categories - Get all categories
router.get('/', (req: Request, res: Response<ApiResponse<Category[]>>) => {
  try {
    const categories = db.getAllCategories();
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch categories' });
  }
});

// GET /api/categories/:id - Get a single category
router.get('/:id', (req: Request, res: Response<ApiResponse<Category>>) => {
  try {
    const { id } = req.params;
    const category = db.getCategoryById(id);

    if (!category) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch category' });
  }
});

// GET /api/categories/:id/todos - Get todos for a category
router.get('/:id/todos', (req: Request, res: Response<ApiResponse<Todo[]>>) => {
  try {
    const { id } = req.params;
    const category = db.getCategoryById(id);

    if (!category) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    const todos = db.getTodosByCategory(id);
    res.json({ success: true, data: todos });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch category todos' });
  }
});

// POST /api/categories - Create a new category
router.post('/', (req: Request, res: Response<ApiResponse<Category>>) => {
  try {
    const validationErrors = validateCreateCategory(req.body);

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        message: validationErrors.map((e) => `${e.field}: ${e.message}`).join(', '),
      });
    }

    const sanitizedData = sanitizeCreateCategory(req.body);

    // Check for duplicate category name
    const existingCategories = db.getAllCategories();
    const duplicate = existingCategories.find(
      (cat) => cat.name.toLowerCase() === sanitizedData.name.toLowerCase()
    );

    if (duplicate) {
      return res.status(400).json({
        success: false,
        error: 'A category with this name already exists',
      });
    }

    const newCategory: Category = {
      id: uuidv4(),
      name: sanitizedData.name,
      color: sanitizedData.color || '#6B7280',
      createdAt: new Date().toISOString(),
    };

    const created = db.createCategory(newCategory);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create category' });
  }
});

// PUT /api/categories/:id - Update a category
router.put('/:id', (req: Request, res: Response<ApiResponse<Category>>) => {
  try {
    const { id } = req.params;

    // Check if category exists
    const existing = db.getCategoryById(id);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    const validationErrors = validateUpdateCategory(req.body);

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        message: validationErrors.map((e) => `${e.field}: ${e.message}`).join(', '),
      });
    }

    const sanitizedData = sanitizeUpdateCategory(req.body);

    // Check for duplicate category name if name is being updated
    if (sanitizedData.name) {
      const existingCategories = db.getAllCategories();
      const duplicate = existingCategories.find(
        (cat) =>
          cat.id !== id && cat.name.toLowerCase() === sanitizedData.name!.toLowerCase()
      );

      if (duplicate) {
        return res.status(400).json({
          success: false,
          error: 'A category with this name already exists',
        });
      }
    }

    const updated = db.updateCategory(id, sanitizedData);

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update category' });
  }
});

// DELETE /api/categories/:id - Delete a category
router.delete('/:id', (req: Request, res: Response<ApiResponse<null>>) => {
  try {
    const { id } = req.params;

    const existing = db.getCategoryById(id);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    const deleted = db.deleteCategory(id);

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete category' });
  }
});

export default router;

