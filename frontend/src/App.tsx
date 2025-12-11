import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchTodos } from './store/todosSlice';
import { fetchCategories } from './store/categoriesSlice';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  const dispatch = useAppDispatch();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const filter = useAppSelector((state) => state.todos.filter);
  const selectedCategoryId = useAppSelector((state) => state.todos.selectedCategoryId);
  const categories = useAppSelector((state) => state.categories.items);

  useEffect(() => {
    dispatch(fetchTodos());
    dispatch(fetchCategories());
  }, [dispatch]);

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  const getPageTitle = () => {
    if (selectedCategory) {
      return selectedCategory.name;
    }
    switch (filter) {
      case 'active':
        return 'Active Tasks';
      case 'completed':
        return 'Completed Tasks';
      default:
        return 'All Tasks';
    }
  };

  return (
    <div className="app">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="app-body">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main className="main-content">
          <div className="content-container">
            <div className="page-header">
              <h2 className="page-title">{getPageTitle()}</h2>
              {selectedCategory && (
                <span
                  className="page-category-badge"
                  style={{ backgroundColor: selectedCategory.color }}
                >
                  {selectedCategory.name}
                </span>
              )}
            </div>
            <TodoForm />
            <TodoList />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

