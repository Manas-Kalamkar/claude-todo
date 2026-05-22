import { useState } from 'react';
import { CATS } from '../constants';
import styles from './TodoInput.module.css';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [cat, setCat] = useState('work');

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, cat);
    setText('');
  };

  return (
    <div className={styles.row}>
      <input
        className={styles.input}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && submit()}
        placeholder="add something to do..."
        maxLength={120}
        autoFocus
      />
      <select className={styles.select} value={cat} onChange={e => setCat(e.target.value)}>
        {Object.keys(CATS).map(k => (
          <option key={k} value={k}>{k}</option>
        ))}
      </select>
      <button className={styles.addBtn} onClick={submit} aria-label="Add task">
        <i className="ti ti-plus" />
      </button>
    </div>
  );
}
