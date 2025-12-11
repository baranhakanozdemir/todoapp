import {
  Todo,
  Category,
  CreateTodoDTO,
  UpdateTodoDTO,
  CreateCategoryDTO,
  UpdateCategoryDTO,
  ApiResponse,
} from '../types';

const API_BASE = '/api';

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  const data: ApiResponse<T> = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || data.message || 'API call failed');
  }

  return data.data as T;
}

// Todo API
export const todoApi = {
  getAll: () => apiCall<Todo[]>('/todos'),

  getById: (id: string) => apiCall<Todo>(`/todos/${id}`),

  create: (todo: CreateTodoDTO) =>
    apiCall<Todo>('/todos', {
      method: 'POST',
      body: JSON.stringify(todo),
    }),

  update: (id: string, todo: UpdateTodoDTO) =>
    apiCall<Todo>(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(todo),
    }),

  toggle: (id: string) =>
    apiCall<Todo>(`/todos/${id}/toggle`, {
      method: 'PATCH',
    }),

  delete: (id: string) =>
    apiCall<null>(`/todos/${id}`, {
      method: 'DELETE',
    }),
};

// Category API
export const categoryApi = {
  getAll: () => apiCall<Category[]>('/categories'),

  getById: (id: string) => apiCall<Category>(`/categories/${id}`),

  create: (category: CreateCategoryDTO) =>
    apiCall<Category>('/categories', {
      method: 'POST',
      body: JSON.stringify(category),
    }),

  update: (id: string, category: UpdateCategoryDTO) =>
    apiCall<Category>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(category),
    }),

  delete: (id: string) =>
    apiCall<null>(`/categories/${id}`, {
      method: 'DELETE',
    }),
};

