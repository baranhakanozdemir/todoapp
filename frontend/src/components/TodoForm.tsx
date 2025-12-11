import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createTodo } from '../store/todosSlice';
import { CreateTodoDTO } from '../types';
import './TodoForm.css';

export const TodoForm = () => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.items);
  const selectedCategoryId = useAppSelector((state) => state.todos.selectedCategoryId);
  const [isExpanded, setIsExpanded] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    categoryId: selectedCategoryId || '',
  });

  // Update form categoryId when sidebar category selection changes
  useEffect(() => {
    setForm((prev) => ({ ...prev, categoryId: selectedCategoryId || '' }));
  }, [selectedCategoryId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const newTodo: CreateTodoDTO = {
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
      categoryId: form.categoryId || null,
    };

    dispatch(createTodo(newTodo));
    setForm({ title: '', description: '', dueDate: '', categoryId: selectedCategoryId || '' });
    setIsExpanded(false);
  };

  const handleQuickAdd = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && form.title.trim()) {
      handleSubmit(e);
    }
  };

  return (
    <div className={`todo-form-container ${isExpanded ? 'expanded' : ''}`}>
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="form-main">
          <div className="input-with-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="plus-icon"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              onFocus={() => setIsExpanded(true)}
              onKeyDown={handleQuickAdd}
              placeholder="Add a new task..."
              className="form-title-input"
            />
          </div>
          {!isExpanded && (
            <button type="submit" className="btn-add" disabled={!form.title.trim()}>
              Add
            </button>
          )}
        </div>

        {isExpanded && (
          <div className="form-expanded">
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Add description..."
              className="form-description"
            />
            <div className="form-row">
              <div className="form-field">
                <label>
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
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                  onClick={(e) => (e.target as HTMLInputElement).showPicker()}
                  onKeyDown={(e) => e.preventDefault()}
                  min={new Date().toISOString().split('T')[0]}
                  max="2099-12-31"
                  className="form-date"
                />
              </div>
              <div className="form-field">
                <label>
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
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                    <line x1="7" y1="7" x2="7.01" y2="7"></line>
                  </svg>
                  Category
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="form-category"
                >
                  <option value="">No Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-add-full" disabled={!form.title.trim()}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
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
                Add Task
              </button>
              <button
                type="button"
                className="btn-collapse"
                onClick={() => setIsExpanded(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

