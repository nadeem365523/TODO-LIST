import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import FilterTabs from './components/FilterTabs';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('taskflow-todos');
    if (saved) {
      return JSON.parse(saved);
    } else {
      return [
        { id: 1, text: 'Review project proposal for Q2 planning', category: 'Work', priority: 'High', completed: false, date: 'Feb 5' },
        { id: 2, text: 'Buy groceries for the week', category: 'Shopping', priority: 'Medium', completed: true, date: 'Feb 4' },
        { id: 3, text: 'Morning yoga session', category: 'Health', priority: 'Low', completed: false, date: 'Feb 6' },
        { id: 4, text: 'Read 30 minutes', category: 'Personal', priority: 'Medium', completed: false, date: 'Feb 7' },
      ];
    }
  });

  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('taskflow-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = ({ text, priority, category }) => {
    const newTodo = {
      id: Date.now(),
      text,
      priority,
      category,
      completed: false,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (activeFilter === 'active') return !todo.completed;
    if (activeFilter === 'completed') return todo.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <div className="w-full max-w-lg">
        <Header />

        <ProgressBar completed={completedCount} total={todos.length} />

        <TodoInput onAdd={addTodo} />

        <FilterTabs
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          counts={counts}
        />

        <div className="space-y-4">
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}

          {filteredTodos.length === 0 && (
            <div className="text-center text-gray-400 py-10">
              No tasks found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
