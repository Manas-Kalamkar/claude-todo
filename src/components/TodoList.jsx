import TodoItem from './TodoItem';
import styles from './TodoList.module.css';

export default function TodoList({ todos, filter, onToggle, onDelete }) {
  const visible = todos.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return t.cat === filter;
  });

  if (!visible.length) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}><i className="ti ti-checklist" /></div>
        <p className={styles.emptyText}>
          {filter === 'all' ? 'nothing here — add something!' : 'nothing to show'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {visible.map(t => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
