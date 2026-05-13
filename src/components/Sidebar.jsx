import styles from './Sidebar.module.css'

const TOOLS = [
  { id: 'wall', label: 'Wall' },
  { id: 'start', label: 'Start' },
  { id: 'end', label: 'End' },
  { id: 'erase', label: 'Erase' },
]

const SPEED_LABELS = ['Slowest', 'Slow', 'Medium', 'Fast', 'Instant']

export default function Sidebar({
  currentTool, setTool,
  speed, setSpeed,
  stats,
  onGenerateMaze,
  isRunning
}) {
  return (
    <aside className={styles.sidebar}>
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Drawing Tool</h3>
        <div className={styles.toolGrid}>
          {TOOLS.map(t => (
            <button
              key={t.id}
              className={`${styles.toolBtn} ${currentTool === t.id ? styles.active : ''}`}
              onClick={() => setTool(t.id)}
              disabled={isRunning}
            >
              <span className={`${styles.toolDot} ${styles[t.id]}`} />
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Speed</h3>
        <div className={styles.speedControl}>
          <label className={styles.speedLabel}>
            <span>Animation</span>
            <span>{SPEED_LABELS[speed - 1]}</span>
          </label>
          <input
            type="range"
            min={1}
            max={5}
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Maze Generator</h3>
        <div className={styles.mazeBtns}>
          <button className={styles.mazeBtn} onClick={() => onGenerateMaze('recursive')} disabled={isRunning}>Recursive Division</button>
          <button className={styles.mazeBtn} onClick={() => onGenerateMaze('random')} disabled={isRunning}>Random Walls (30%)</button>
          <button className={styles.mazeBtn} onClick={() => onGenerateMaze('spiral')} disabled={isRunning}>Spiral Pattern</button>
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Statistics</h3>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.visited}</span>
            <span className={styles.statLabel}>Visited</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.pathLen}</span>
            <span className={styles.statLabel}>Path len</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.time}</span>
            <span className={styles.statLabel}>ms</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.walls}</span>
            <span className={styles.statLabel}>Walls</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Legend</h3>
        <div className={styles.legendList}>
          {[
            { color: 'var(--cell-start)', label: 'Start node' },
            { color: 'var(--cell-end)', label: 'End node' },
            { color: 'var(--cell-wall)', label: 'Wall', border: '1px solid rgba(255,255,255,0.15)' },
            { color: 'var(--cell-visited)', label: 'Visited' },
            { color: 'var(--cell-frontier)', label: 'Frontier' },
            { color: 'var(--cell-path)', label: 'Shortest path' },
          ].map(item => (
            <div key={item.label} className={styles.legendItem}>
              <span className={styles.legendDot} style={{ background: item.color, border: item.border }} />
              {item.label}
            </div>
          ))}
        </div>
      </section>
    </aside>
  )
}
