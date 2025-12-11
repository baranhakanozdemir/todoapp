import { ValidationError, CreateTodoDTO, UpdateTodoDTO, CreateCategoryDTO, UpdateCategoryDTO } from '../types';

export const validateCreateTodo = (data: unknown): ValidationError[] => {
  const errors: ValidationError[] = [];
  
  if (!data || typeof data !== 'object') {
    errors.push({ field: 'body', message: 'Request body is required' });
    return errors;
  }

  const body = data as Record<string, unknown>;

  // Title validation
  if (!body.title) {
    errors.push({ field: 'title', message: 'Title is required' });
  } else if (typeof body.title !== 'string') {
    errors.push({ field: 'title', message: 'Title must be a string' });
  } else if (body.title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Title cannot be empty' });
  } else if (body.title.length > 200) {
    errors.push({ field: 'title', message: 'Title must be less than 200 characters' });
  }

  // Description validation (optional)
  if (body.description !== undefined && body.description !== null) {
    if (typeof body.description !== 'string') {
      errors.push({ field: 'description', message: 'Description must be a string' });
    } else if (body.description.length > 1000) {
      errors.push({ field: 'description', message: 'Description must be less than 1000 characters' });
    }
  }

  // Due date validation (optional)
  if (body.dueDate !== undefined && body.dueDate !== null) {
    if (typeof body.dueDate !== 'string') {
      errors.push({ field: 'dueDate', message: 'Due date must be a string' });
    } else {
      const date = new Date(body.dueDate);
      if (isNaN(date.getTime())) {
        errors.push({ field: 'dueDate', message: 'Due date must be a valid date' });
      }
    }
  }

  // Category ID validation (optional)
  if (body.categoryId !== undefined && body.categoryId !== null) {
    if (typeof body.categoryId !== 'string') {
      errors.push({ field: 'categoryId', message: 'Category ID must be a string' });
    }
  }

  return errors;
};

export const validateUpdateTodo = (data: unknown): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    errors.push({ field: 'body', message: 'Request body is required' });
    return errors;
  }

  const body = data as Record<string, unknown>;

  // At least one field should be present
  const hasValidField = ['title', 'description', 'dueDate', 'categoryId', 'completed'].some(
    (field) => body[field] !== undefined
  );

  if (!hasValidField) {
    errors.push({ field: 'body', message: 'At least one field to update is required' });
    return errors;
  }

  // Title validation (optional for update)
  if (body.title !== undefined) {
    if (typeof body.title !== 'string') {
      errors.push({ field: 'title', message: 'Title must be a string' });
    } else if (body.title.trim().length === 0) {
      errors.push({ field: 'title', message: 'Title cannot be empty' });
    } else if (body.title.length > 200) {
      errors.push({ field: 'title', message: 'Title must be less than 200 characters' });
    }
  }

  // Description validation
  if (body.description !== undefined && body.description !== null) {
    if (typeof body.description !== 'string') {
      errors.push({ field: 'description', message: 'Description must be a string' });
    } else if (body.description.length > 1000) {
      errors.push({ field: 'description', message: 'Description must be less than 1000 characters' });
    }
  }

  // Due date validation
  if (body.dueDate !== undefined && body.dueDate !== null) {
    if (typeof body.dueDate !== 'string') {
      errors.push({ field: 'dueDate', message: 'Due date must be a string' });
    } else {
      const date = new Date(body.dueDate);
      if (isNaN(date.getTime())) {
        errors.push({ field: 'dueDate', message: 'Due date must be a valid date' });
      }
    }
  }

  // Completed validation
  if (body.completed !== undefined && typeof body.completed !== 'boolean') {
    errors.push({ field: 'completed', message: 'Completed must be a boolean' });
  }

  return errors;
};

export const validateCreateCategory = (data: unknown): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    errors.push({ field: 'body', message: 'Request body is required' });
    return errors;
  }

  const body = data as Record<string, unknown>;

  // Name validation
  if (!body.name) {
    errors.push({ field: 'name', message: 'Name is required' });
  } else if (typeof body.name !== 'string') {
    errors.push({ field: 'name', message: 'Name must be a string' });
  } else if (body.name.trim().length === 0) {
    errors.push({ field: 'name', message: 'Name cannot be empty' });
  } else if (body.name.length > 50) {
    errors.push({ field: 'name', message: 'Name must be less than 50 characters' });
  }

  // Color validation (optional)
  if (body.color !== undefined) {
    if (typeof body.color !== 'string') {
      errors.push({ field: 'color', message: 'Color must be a string' });
    } else if (!/^#[0-9A-Fa-f]{6}$/.test(body.color)) {
      errors.push({ field: 'color', message: 'Color must be a valid hex color (e.g., #FF5733)' });
    }
  }

  return errors;
};

export const validateUpdateCategory = (data: unknown): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    errors.push({ field: 'body', message: 'Request body is required' });
    return errors;
  }

  const body = data as Record<string, unknown>;

  // At least one field should be present
  const hasValidField = ['name', 'color'].some((field) => body[field] !== undefined);

  if (!hasValidField) {
    errors.push({ field: 'body', message: 'At least one field to update is required' });
    return errors;
  }

  // Name validation (optional for update)
  if (body.name !== undefined) {
    if (typeof body.name !== 'string') {
      errors.push({ field: 'name', message: 'Name must be a string' });
    } else if (body.name.trim().length === 0) {
      errors.push({ field: 'name', message: 'Name cannot be empty' });
    } else if (body.name.length > 50) {
      errors.push({ field: 'name', message: 'Name must be less than 50 characters' });
    }
  }

  // Color validation
  if (body.color !== undefined) {
    if (typeof body.color !== 'string') {
      errors.push({ field: 'color', message: 'Color must be a string' });
    } else if (!/^#[0-9A-Fa-f]{6}$/.test(body.color)) {
      errors.push({ field: 'color', message: 'Color must be a valid hex color (e.g., #FF5733)' });
    }
  }

  return errors;
};

export const sanitizeCreateTodo = (data: Record<string, unknown>): CreateTodoDTO => {
  return {
    title: (data.title as string).trim(),
    description: data.description ? (data.description as string).trim() : '',
    dueDate: data.dueDate as string | null || null,
    categoryId: data.categoryId as string | null || null,
  };
};

export const sanitizeUpdateTodo = (data: Record<string, unknown>): UpdateTodoDTO => {
  const sanitized: UpdateTodoDTO = {};
  
  if (data.title !== undefined) sanitized.title = (data.title as string).trim();
  if (data.description !== undefined) sanitized.description = data.description ? (data.description as string).trim() : '';
  if (data.dueDate !== undefined) sanitized.dueDate = data.dueDate as string | null;
  if (data.categoryId !== undefined) sanitized.categoryId = data.categoryId as string | null;
  if (data.completed !== undefined) sanitized.completed = data.completed as boolean;
  
  return sanitized;
};

export const sanitizeCreateCategory = (data: Record<string, unknown>): CreateCategoryDTO => {
  return {
    name: (data.name as string).trim(),
    color: data.color as string || '#6B7280',
  };
};

export const sanitizeUpdateCategory = (data: Record<string, unknown>): UpdateCategoryDTO => {
  const sanitized: UpdateCategoryDTO = {};
  
  if (data.name !== undefined) sanitized.name = (data.name as string).trim();
  if (data.color !== undefined) sanitized.color = data.color as string;
  
  return sanitized;
};

