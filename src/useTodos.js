import { useState, useEffect } from 'react';
import { SAMPLE_TODOS } from './constants';

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function loadTodos() {
  try {
    const saved = localStorage.getItem('todos_v2');
    if (saved) return JSON.parse(saved);
  } catch {}
  return SAMPLE_TODOS.map(t => ({ ...t, id: genId() }));
}

export function useTodos() {
  const [todos, setTodos] = useState(loadTodos);

  useEffect(() => {
    try { localStorage.setItem('todos_v2', JSON.stringify(todos)); } catch {}
  }, [todos]);

  const addTodo = (text, cat) => {
    setTodos(prev => [{ id: genId(), text, cat, done: false }, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const clearDone = () => {
    setTodos(prev => prev.filter(t => !t.done));
  };

  return { todos, addTodo, toggleTodo, deleteTodo, clearDone };
}
