import styles from './Header.module.css'

const ALGORITHMS = [
  { value: 'dijkstra', label: "Dijkstra's" },
  { value: 'astar', label: 'A* Search' },
  { value: 'bfs', label: 'Breadth-First' },
  { value: 'dfs', label: 'Depth-First' },
  { value: 'greedy', label: 'Greedy BFS' },
]

export default function Header({ algo, setAlgo, isRunning, onRun, onClearPath, onClearAll }) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 8L8 2L14 8L8 14Z" stroke="white" strokeWidth="1.5" fill="none" />
            <circle cx="2" cy="8" r="2" fill="white" />
            <circle cx="14" cy="8" r="2" fill="white" />
          </svg>
        </div>
        <span className={styles.logoText}>
          path<span>finder</span>
        </span>
      </div>

      <div className={styles.controls}>
        <select
          className={styles.select}
          value={algo}
          onChange={e => setAlgo(e.target.value)}
          disabled={isRunning}
        >
          {ALGORITHMS.map(a => (
            <option key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>

        <button
          className={`${styles.btn} ${styles.btnSuccess}`}
          onClick={onRun}
          disabled={isRunning}
        >
          ▶ Visualize
        </button>

        <button
          className={styles.btn}
          onClick={onClearPath}
          disabled={isRunning}
        >
          Clear Path
        </button>

        <button
          className={`${styles.btn} ${styles.btnDanger}`}
          onClick={onClearAll}
          disabled={isRunning}
        >
          ✕ Clear All
        </button>
      </div>
    </header>
  )
}
