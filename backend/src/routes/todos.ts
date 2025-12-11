import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db';
import { Todo, ApiResponse } from '../types';
import {
  validateCreateTodo,
  validateUpdateTodo,
  sanitizeCreateTodo,
  sanitizeUpdateTodo,
} from '../utils/validation';

const router = Router();

// GET /api/todos - Get all todos
router.get('/', (req: Request, res: Response<ApiResponse<Todo[]>>) => {
  try {
    const todos = db.getAllTodos();
    res.json({ success: true, data: todos });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch todos' });
  }
});

// GET /api/todos/:id - Get a single todo
router.get('/:id', (req: Request, res: Response<ApiResponse<Todo>>) => {
  try {
    const { id } = req.params;
    const todo = db.getTodoById(id);

    if (!todo) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    res.json({ success: true, data: todo });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch todo' });
  }
});

// POST /api/todos - Create a new todo
router.post('/', (req: Request, res: Response<ApiResponse<Todo>>) => {
  try {
    const validationErrors = validateCreateTodo(req.body);

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        message: validationErrors.map((e) => `${e.field}: ${e.message}`).join(', '),
      });
    }

    const sanitizedData = sanitizeCreateTodo(req.body);

    // Verify category exists if provided
    if (sanitizedData.categoryId) {
      const category = db.getCategoryById(sanitizedData.categoryId);
      if (!category) {
        return res.status(400).json({
          success: false,
          error: 'Invalid category ID',
        });
      }
    }

    const now = new Date().toISOString();
    const newTodo: Todo = {
      id: uuidv4(),
      title: sanitizedData.title,
      description: sanitizedData.description || '',
      dueDate: sanitizedData.dueDate || null,
      categoryId: sanitizedData.categoryId || null,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    const created = db.createTodo(newTodo);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create todo' });
  }
});

// PUT /api/todos/:id - Update a todo
router.put('/:id', (req: Request, res: Response<ApiResponse<Todo>>) => {
  try {
    const { id } = req.params;

    // Check if todo exists
    const existing = db.getTodoById(id);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    const validationErrors = validateUpdateTodo(req.body);

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        message: validationErrors.map((e) => `${e.field}: ${e.message}`).join(', '),
      });
    }

    const sanitizedData = sanitizeUpdateTodo(req.body);

    // Verify category exists if provided
    if (sanitizedData.categoryId) {
      const category = db.getCategoryById(sanitizedData.categoryId);
      if (!category) {
        return res.status(400).json({
          success: false,
          error: 'Invalid category ID',
        });
      }
    }

    const updated = db.updateTodo(id, sanitizedData);

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update todo' });
  }
});

// PATCH /api/todos/:id/toggle - Toggle todo completion status
router.patch('/:id/toggle', (req: Request, res: Response<ApiResponse<Todo>>) => {
  try {
    const { id } = req.params;

    const existing = db.getTodoById(id);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    const updated = db.updateTodo(id, { completed: !existing.completed });

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to toggle todo' });
  }
});

// DELETE /api/todos/:id - Delete a todo
router.delete('/:id', (req: Request, res: Response<ApiResponse<null>>) => {
  try {
    const { id } = req.params;

    const existing = db.getTodoById(id);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    const deleted = db.deleteTodo(id);

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Todo not found' });
    }

    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete todo' });
  }
});

export default router;

