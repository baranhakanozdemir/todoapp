import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setFilter,
  setSortBy,
  setSortOrder,
  setSelectedCategory,
} from '../store/todosSlice';
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from '../store/categoriesSlice';
import { FilterStatus, SortBy, Category } from '../types';
import './Sidebar.css';

const PRESET_COLORS = [
  '#EF4444',
  '#F59E0B',
  '#10B981',
  '#3B82F6',
  '#8B5CF6',
  '#EC4899',
  '#6366F1',
  '#14B8A6',
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const dispatch = useAppDispatch();
  const { filter, sortBy, sortOrder, selectedCategoryId } = useAppSelector(
    (state) => state.todos
  );
  const categories = useAppSelector((state) => state.categories.items);
  const todos = useAppSelector((state) => state.todos.items);

  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState(PRESET_COLORS[0]);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const handleFilterChange = (newFilter: FilterStatus) => {
    dispatch(setFilter(newFilter));
    onClose();
  };

  const handleSortChange = (newSortBy: SortBy) => {
    if (sortBy === newSortBy) {
      dispatch(setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'));
    } else {
      dispatch(setSortBy(newSortBy));
      dispatch(setSortOrder('asc'));
    }
  };

  const handleCategorySelect = (categoryId: string | null) => {
    dispatch(setSelectedCategory(categoryId === selectedCategoryId ? null : categoryId));
    onClose();
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    dispatch(
      createCategory({
        name: newCategoryName.trim(),
        color: newCategoryColor,
      })
    );
    setNewCategoryName('');
    setNewCategoryColor(PRESET_COLORS[Math.floor(Math.random() * PRESET_COLORS.length)]);
    setIsAddingCategory(false);
  };

  const handleUpdateCategory = () => {
    if (!editingCategory || !editingCategory.name.trim()) return;
    dispatch(
      updateCategory({
        id: editingCategory.id,
        category: {
          name: editingCategory.name.trim(),
          color: editingCategory.color,
        },
      })
    );
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    if (window.confirm('Delete this category? Tasks will become uncategorized.')) {
      dispatch(deleteCategory(id));
      if (selectedCategoryId === id) {
        dispatch(setSelectedCategory(null));
      }
    }
  };

  const getCategoryCount = (categoryId: string) => {
    return todos.filter((t) => t.categoryId === categoryId).length;
  };

  const getFilterCount = (filterType: FilterStatus) => {
    switch (filterType) {
      case 'active':
        return todos.filter((t) => !t.completed).length;
      case 'completed':
        return todos.filter((t) => t.completed).length;
      default:
        return todos.length;
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-section">
        <h2 className="sidebar-title">Filter</h2>
        <div className="filter-options">
          {(['all', 'active', 'completed'] as FilterStatus[]).map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => handleFilterChange(f)}
            >
              <span className="filter-name">{f.charAt(0).toUpperCase() + f.slice(1)}</span>
              <span className="filter-count">{getFilterCount(f)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h2 className="sidebar-title">Sort By</h2>
        <div className="sort-options">
          <button
            className={`sort-btn ${sortBy === 'createdAt' ? 'active' : ''}`}
            onClick={() => handleSortChange('createdAt')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            Created
            {sortBy === 'createdAt' && (
              <span className="sort-direction">{sortOrder === 'asc' ? '↑' : '↓'}</span>
            )}
          </button>
          <button
            className={`sort-btn ${sortBy === 'dueDate' ? 'active' : ''}`}
            onClick={() => handleSortChange('dueDate')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Due Date
            {sortBy === 'dueDate' && (
              <span className="sort-direction">{sortOrder === 'asc' ? '↑' : '↓'}</span>
            )}
          </button>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title-row">
          <h2 className="sidebar-title">Categories</h2>
          <button
            className="btn-add-category"
            onClick={() => setIsAddingCategory(true)}
            title="Add Category"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>

        {isAddingCategory && (
          <div className="category-form">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Category name"
              className="category-input"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
            />
            <div className="color-picker">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  className={`color-option ${newCategoryColor === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setNewCategoryColor(color)}
                />
              ))}
            </div>
            <div className="category-form-actions">
              <button className="btn-save-cat" onClick={handleAddCategory}>
                Add
              </button>
              <button
                className="btn-cancel-cat"
                onClick={() => {
                  setIsAddingCategory(false);
                  setNewCategoryName('');
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="category-list">
          <button
            className={`category-btn ${selectedCategoryId === null ? 'active' : ''}`}
            onClick={() => handleCategorySelect(null)}
          >
            <span className="category-color all"></span>
            <span className="category-name">All Categories</span>
            <span className="category-count">{todos.length}</span>
          </button>

          {categories.map((category) =>
            editingCategory?.id === category.id ? (
              <div key={category.id} className="category-edit-form">
                <input
                  type="text"
                  value={editingCategory.name}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, name: e.target.value })
                  }
                  className="category-input"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleUpdateCategory()}
                />
                <div className="color-picker">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color}
                      className={`color-option ${editingCategory.color === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() =>
                        setEditingCategory({ ...editingCategory, color })
                      }
                    />
                  ))}
                </div>
                <div className="category-form-actions">
                  <button className="btn-save-cat" onClick={handleUpdateCategory}>
                    Save
                  </button>
                  <button
                    className="btn-cancel-cat"
                    onClick={() => setEditingCategory(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div
                key={category.id}
                className={`category-item ${selectedCategoryId === category.id ? 'active' : ''}`}
              >
                <button
                  className="category-btn"
                  onClick={() => handleCategorySelect(category.id)}
                >
                  <span
                    className="category-color"
                    style={{ backgroundColor: category.color }}
                  ></span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">
                    {getCategoryCount(category.id)}
                  </span>
                </button>
                <div className="category-actions">
                  <button
                    className="btn-edit-cat"
                    onClick={() => setEditingCategory(category)}
                    title="Edit"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button
                    className="btn-delete-cat"
                    onClick={() => handleDeleteCategory(category.id)}
                    title="Delete"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </aside>
  );
};

