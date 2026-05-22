import { FILTER_DEFS } from '../constants';
import styles from './Filters.module.css';

export default function Filters({ active, onChange }) {
  return (
    <div className={styles.filters}>
      {FILTER_DEFS.map(f => (
        <button
          key={f.key}
          className={`${styles.btn} ${active === f.key ? styles.active : ''}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
