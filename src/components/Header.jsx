import styles from './Header.module.css';

export default function Header({ total, done, dateLabel }) {
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <span className={styles.title}>today</span>
        <span className={styles.dot} />
      </div>
      <p className={styles.date}>{dateLabel}</p>
      <div className={styles.progressWrap}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.stats}>
        <span className={styles.pill}>{total} task{total !== 1 ? 's' : ''}</span>
        <span className={`${styles.pill} ${styles.donePill}`}>{done} done</span>
        <span className={styles.pill}>{pct}% complete</span>
      </div>
    </header>
  );
}
