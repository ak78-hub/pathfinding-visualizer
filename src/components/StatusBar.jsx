import styles from './StatusBar.module.css'

export default function StatusBar({ message, state }) {
  return (
    <div className={styles.statusBar}>
      <span className={`${styles.dot} ${styles[state] || ''}`} />
      <span className={styles.message}>{message}</span>
      <span className={styles.shortcuts}>
        <span><kbd className={styles.kbd}>Drag</kbd> draw walls</span>
        <span><kbd className={styles.kbd}>Shift+drag</kbd> erase</span>
        <span><kbd className={styles.kbd}>Space</kbd> run</span>
      </span>
    </div>
  )
}
