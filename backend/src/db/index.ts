import { Todo, Category } from '../types';
import { v4 as uuidv4 } from 'uuid';

// In-memory database
class InMemoryDB {
  private todos: Map<string, Todo> = new Map();
  private categories: Map<string, Category> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData(): void {
    // Seed categories
    const categories: Category[] = [
      {
        id: uuidv4(),
        name: 'Work',
        color: '#3B82F6',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        name: 'Personal',
        color: '#10B981',
        createdAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        name: 'Shopping',
        color: '#F59E0B',
        createdAt: new Date().toISOString(),
      },
    ];

    categories.forEach((cat) => this.categories.set(cat.id, cat));

    // Seed todos
    const workCategoryId = categories[0].id;
    const personalCategoryId = categories[1].id;

    const todos: Todo[] = [
      {
        id: uuidv4(),
        title: 'Complete project proposal',
        description: 'Write and submit the Q4 project proposal document',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        categoryId: workCategoryId,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Review pull requests',
        description: 'Review pending PRs from the team',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        categoryId: workCategoryId,
        completed: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: 'Go to the gym',
        description: 'Leg day workout',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        categoryId: personalCategoryId,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    todos.forEach((todo) => this.todos.set(todo.id, todo));
  }

  // Todo operations
  getAllTodos(): Todo[] {
    return Array.from(this.todos.values());
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.get(id);
  }

  createTodo(todo: Todo): Todo {
    this.todos.set(todo.id, todo);
    return todo;
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | undefined {
    const existing = this.todos.get(id);
    if (!existing) return undefined;

    const updated: Todo = {
      ...existing,
      ...updates,
      id: existing.id,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.todos.set(id, updated);
    return updated;
  }

  deleteTodo(id: string): boolean {
    return this.todos.delete(id);
  }

  // Category operations
  getAllCategories(): Category[] {
    return Array.from(this.categories.values());
  }

  getCategoryById(id: string): Category | undefined {
    return this.categories.get(id);
  }

  createCategory(category: Category): Category {
    this.categories.set(category.id, category);
    return category;
  }

  updateCategory(id: string, updates: Partial<Category>): Category | undefined {
    const existing = this.categories.get(id);
    if (!existing) return undefined;

    const updated: Category = {
      ...existing,
      ...updates,
      id: existing.id,
      createdAt: existing.createdAt,
    };
    this.categories.set(id, updated);
    return updated;
  }

  deleteCategory(id: string): boolean {
    // Also remove categoryId from todos that have this category
    this.todos.forEach((todo) => {
      if (todo.categoryId === id) {
        todo.categoryId = null;
      }
    });
    return this.categories.delete(id);
  }

  getTodosByCategory(categoryId: string): Todo[] {
    return Array.from(this.todos.values()).filter(
      (todo) => todo.categoryId === categoryId
    );
  }
}

// Export singleton instance
export const db = new InMemoryDB();

