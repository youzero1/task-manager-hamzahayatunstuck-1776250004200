'use client';

import { useState } from 'react';
import { Todo, FilterType } from '@/types';
import TodoInput from './TodoInput';
import TodoItem from './TodoItem';
import TodoFilter from './TodoFilter';

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  function addTodo(text: string): void {
    const newTodo: Todo = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id: string): void {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id: string): void {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function editTodo(id: string, newText: string): void {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }

  function clearCompleted(): void {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="w-full max-w-xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-indigo-600 mb-2">Todo App</h1>
        <p className="text-gray-500">Stay organized, get things done</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6">
          <TodoInput onAdd={addTodo} />
        </div>

        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
        />

        <div className="divide-y divide-gray-100">
          {filteredTodos.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              {filter === 'all' && todos.length === 0 && (
                <div>
                  <div className="text-5xl mb-3">📝</div>
                  <p className="text-lg font-medium">No todos yet</p>
                  <p className="text-sm">Add your first todo above!</p>
                </div>
              )}
              {filter === 'active' && (
                <div>
                  <div className="text-5xl mb-3">🎉</div>
                  <p className="text-lg font-medium">All done!</p>
                  <p className="text-sm">No active todos remaining</p>
                </div>
              )}
              {filter === 'completed' && (
                <div>
                  <div className="text-5xl mb-3">🚀</div>
                  <p className="text-lg font-medium">Nothing completed yet</p>
                  <p className="text-sm">Start checking off your todos!</p>
                </div>
              )}
              {filter === 'all' && todos.length > 0 && (
                <p>No matching todos</p>
              )}
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {completedCount > 0 && (
          <div className="p-4 border-t border-gray-100 flex justify-end">
            <button
              onClick={clearCompleted}
              className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              Clear completed ({completedCount})
            </button>
          </div>
        )}
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        {todos.length} total · {activeCount} active · {completedCount} completed
      </p>
    </div>
  );
}
