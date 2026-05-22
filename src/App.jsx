import { useState } from 'react';
import { useTodos } from './useTodos';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import Filters from './components/Filters';
import TodoList from './components/TodoList';
import styles from './App.module.css';

const dateLabel = new Date().toLocaleDateString('en-US', {
  weekday: 'long', month: 'long', day: 'numeric',
}).toLowerCase();

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearDone } = useTodos();
  const [filter, setFilter] = useState('all');

  const done = todos.filter(t => t.done).length;

  return (
    <div className={styles.app}>
      <Header total={todos.length} done={done} dateLabel={dateLabel} />
      <TodoInput onAdd={addTodo} />
      <Filters active={filter} onChange={setFilter} />
      <TodoList todos={todos} filter={filter} onToggle={toggleTodo} onDelete={deleteTodo} />
      <div className={styles.clearWrap}>
        <button className={styles.clearBtn} onClick={clearDone}>clear completed</button>
      </div>
    </div>
  );
}
