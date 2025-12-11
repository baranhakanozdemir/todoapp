// Todo Types
export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  categoryId: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoDTO {
  title: string;
  description?: string;
  dueDate?: string | null;
  categoryId?: string | null;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
  dueDate?: string | null;
  categoryId?: string | null;
  completed?: boolean;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface CreateCategoryDTO {
  name: string;
  color?: string;
}

export interface UpdateCategoryDTO {
  name?: string;
  color?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Filter and Sort Types
export type FilterStatus = 'all' | 'active' | 'completed';
export type SortBy = 'dueDate' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

// UI State Types
export interface TodosState {
  items: Todo[];
  loading: boolean;
  error: string | null;
  filter: FilterStatus;
  sortBy: SortBy;
  sortOrder: SortOrder;
  selectedCategoryId: string | null;
}

export interface CategoriesState {
  items: Category[];
  loading: boolean;
  error: string | null;
}

