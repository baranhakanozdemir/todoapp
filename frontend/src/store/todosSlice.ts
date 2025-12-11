import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { todoApi } from '../services/api';
import {
  Todo,
  TodosState,
  CreateTodoDTO,
  UpdateTodoDTO,
  FilterStatus,
  SortBy,
  SortOrder,
} from '../types';

const initialState: TodosState = {
  items: [],
  loading: false,
  error: null,
  filter: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  selectedCategoryId: null,
};

// Async thunks
export const fetchTodos = createAsyncThunk('todos/fetchAll', async () => {
  return await todoApi.getAll();
});

export const createTodo = createAsyncThunk(
  'todos/create',
  async (todo: CreateTodoDTO) => {
    return await todoApi.create(todo);
  }
);

export const updateTodo = createAsyncThunk(
  'todos/update',
  async ({ id, todo }: { id: string; todo: UpdateTodoDTO }) => {
    return await todoApi.update(id, todo);
  }
);

export const toggleTodo = createAsyncThunk(
  'todos/toggle',
  async (id: string) => {
    return await todoApi.toggle(id);
  }
);

export const deleteTodo = createAsyncThunk(
  'todos/delete',
  async (id: string) => {
    await todoApi.delete(id);
    return id;
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<FilterStatus>) => {
      state.filter = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortBy>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategoryId = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch todos';
      })
      // Create todo
      .addCase(createTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create todo';
      })
      // Update todo
      .addCase(updateTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update todo';
      })
      // Toggle todo
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(toggleTodo.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to toggle todo';
      })
      // Delete todo
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to delete todo';
      });
  },
});

export const {
  setFilter,
  setSortBy,
  setSortOrder,
  setSelectedCategory,
  clearError,
} = todosSlice.actions;

export default todosSlice.reducer;

// Selectors
export const selectFilteredAndSortedTodos = (state: {
  todos: TodosState;
}): Todo[] => {
  let todos = [...state.todos.items];

  // Filter by category
  if (state.todos.selectedCategoryId !== null) {
    todos = todos.filter(
      (todo) => todo.categoryId === state.todos.selectedCategoryId
    );
  }

  // Filter by completion status
  switch (state.todos.filter) {
    case 'active':
      todos = todos.filter((todo) => !todo.completed);
      break;
    case 'completed':
      todos = todos.filter((todo) => todo.completed);
      break;
  }

  // Sort
  todos.sort((a, b) => {
    let comparison = 0;
    const sortField = state.todos.sortBy;

    if (sortField === 'dueDate') {
      const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
      const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
      comparison = aDate - bDate;
    } else {
      comparison =
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }

    return state.todos.sortOrder === 'asc' ? comparison : -comparison;
  });

  return todos;
};

export const selectTodosGroupedByCategory = (state: {
  todos: TodosState;
}): Map<string | null, Todo[]> => {
  const filteredTodos = selectFilteredAndSortedTodos(state);
  const grouped = new Map<string | null, Todo[]>();

  filteredTodos.forEach((todo) => {
    const key = todo.categoryId;
    if (!grouped.has(key)) {
      grouped.set(key, []);
    }
    grouped.get(key)!.push(todo);
  });

  return grouped;
};

