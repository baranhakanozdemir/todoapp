import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { categoryApi } from '../services/api';
import {
  Category,
  CategoriesState,
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from '../types';

const initialState: CategoriesState = {
  items: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchCategories = createAsyncThunk(
  'categories/fetchAll',
  async () => {
    return await categoryApi.getAll();
  }
);

export const createCategory = createAsyncThunk(
  'categories/create',
  async (category: CreateCategoryDTO) => {
    return await categoryApi.create(category);
  }
);

export const updateCategory = createAsyncThunk(
  'categories/update',
  async ({ id, category }: { id: string; category: UpdateCategoryDTO }) => {
    return await categoryApi.update(id, category);
  }
);

export const deleteCategory = createAsyncThunk(
  'categories/delete',
  async (id: string) => {
    await categoryApi.delete(id);
    return id;
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch categories';
      })
      // Create category
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create category';
      })
      // Update category
      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update category';
      })
      // Delete category
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to delete category';
      });
  },
});

export const { clearError } = categoriesSlice.actions;

export default categoriesSlice.reducer;

// Selectors
export const selectCategoryById = (
  state: { categories: CategoriesState },
  id: string | null
): Category | undefined => {
  if (!id) return undefined;
  return state.categories.items.find((c) => c.id === id);
};

