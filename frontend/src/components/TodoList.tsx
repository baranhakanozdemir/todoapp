import { useAppSelector } from '../store/hooks';
import { selectTodosGroupedByCategory } from '../store/todosSlice';
import { selectCategoryById } from '../store/categoriesSlice';
import { TodoItem } from './TodoItem';
import { Todo } from '../types';
import './TodoList.css';

interface CategoryGroupProps {
  categoryId: string | null;
  todos: Todo[];
}

const CategoryGroup = ({ categoryId, todos }: CategoryGroupProps) => {
  const category = useAppSelector((state) => selectCategoryById(state, categoryId));

  return (
    <div className="category-group">
      <div className="category-group-header">
        {category ? (
          <>
            <span
              className="category-dot"
              style={{ backgroundColor: category.color }}
            ></span>
            <h3>{category.name}</h3>
          </>
        ) : (
          <>
            <span className="category-dot uncategorized"></span>
            <h3>Uncategorized</h3>
          </>
        )}
        <span className="category-count">{todos.length}</span>
      </div>
      <div className="category-todos">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
};

export const TodoList = () => {
  const todos = useAppSelector((state) => state.todos.items);
  const loading = useAppSelector((state) => state.todos.loading);
  const error = useAppSelector((state) => state.todos.error);
  const filter = useAppSelector((state) => state.todos.filter);
  const selectedCategoryId = useAppSelector((state) => state.todos.selectedCategoryId);
  const groupedTodos = useAppSelector(selectTodosGroupedByCategory);

  if (loading && todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <div className="loading-spinner"></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="todo-list-empty error">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <p>{error}</p>
      </div>
    );
  }

  const totalTodos = Array.from(groupedTodos.values()).flat().length;

  if (totalTodos === 0) {
    return (
      <div className="todo-list-empty">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <h3>
          {filter === 'all' && selectedCategoryId === null
            ? 'No tasks yet'
            : filter === 'completed'
            ? 'No completed tasks'
            : filter === 'active'
            ? 'No active tasks'
            : 'No tasks in this category'}
        </h3>
        <p>
          {filter === 'all' && selectedCategoryId === null
            ? 'Add a new task to get started!'
            : 'Try changing your filters'}
        </p>
      </div>
    );
  }

  // Convert Map to array and sort (uncategorized last)
  const groupedArray = Array.from(groupedTodos.entries()).sort((a, b) => {
    if (a[0] === null) return 1;
    if (b[0] === null) return -1;
    return 0;
  });

  return (
    <div className="todo-list">
      {groupedArray.map(([categoryId, categoryTodos]) => (
        <CategoryGroup
          key={categoryId || 'uncategorized'}
          categoryId={categoryId}
          todos={categoryTodos}
        />
      ))}
    </div>
  );
};

