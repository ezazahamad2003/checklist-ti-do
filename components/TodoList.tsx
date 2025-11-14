'use client';

import { useState, useEffect } from 'react';
import { TodoItem } from '@/lib/types';
import { loadTodos, saveTodos } from '@/lib/localStorage';

export default function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [isClient, setIsClient] = useState(false);

  // Load todos on mount (client-side only)
  useEffect(() => {
    setIsClient(true);
    const loaded = loadTodos();
    setTodos(loaded);
  }, []);

  const handleAddTodo = () => {
    const text = newTodoText.trim();
    if (!text) return;

    const newTodo: TodoItem = {
      id: `todo-${Date.now()}`,
      text,
      createdAt: new Date().toISOString(),
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
    setNewTodoText('');
  };

  const handleToggleTodo = (id: string) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  // Don't render until client-side to avoid hydration mismatch
  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading todos...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-none space-y-4">
      {/* Add Todo Form */}
      <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4">
        <h2 className="text-xl font-bold text-gray-100 mb-3">To-Do List</h2>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            onClick={handleAddTodo}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4">
        {todos.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-gray-400 text-base">
              No tasks yet — add your first one above
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-start gap-3 p-3 rounded-md hover:bg-gray-700 transition-colors group"
              >
                <input
                  type="checkbox"
                  onChange={() => handleToggleTodo(todo.id)}
                  className="mt-1 h-5 w-5 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-gray-800 cursor-pointer"
                />
                <div className="flex-1">
                  <p className="text-gray-100">{todo.text}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Added {new Date(todo.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
