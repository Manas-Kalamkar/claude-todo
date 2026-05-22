import { useEffect, useRef } from 'react';
import { CATS } from '../constants';
import styles from './TodoItem.module.css';

const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');

function catStyle(cat) {
  const c = CATS[cat] || CATS.other;
  return darkMQ.matches
    ? { background: c.bgDark, color: c.textDark }
    : { background: c.bg, color: c.text };
}

export default function TodoItem({ todo, onToggle, onDelete }) {
  const c = CATS[todo.cat] || CATS.other;

  return (
    <div className={`${styles.item} ${todo.done ? styles.completed : ''}`}>
      <div className={styles.accentBar} style={{ background: c.color }} />
      <button
        className={styles.checkBtn}
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle done"
      >
        {todo.done && <i className="ti ti-check" />}
      </button>
      <span className={styles.text}>{todo.text}</span>
      <span className={styles.tag} style={catStyle(todo.cat)}>{todo.cat}</span>
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
      >
        <i className="ti ti-trash" />
      </button>
    </div>
  );
}
