import { useRef } from 'react'
import { CELL, CELL_STATES } from '../utils/gridUtils.js'
import styles from './GridView.module.css'

const CELL_CLASS = {
  [CELL_STATES.EMPTY]: styles.empty,
  [CELL_STATES.WALL]: styles.wall,
  [CELL_STATES.START]: styles.start,
  [CELL_STATES.END]: styles.end,
  [CELL_STATES.VISITED]: styles.visited,
  [CELL_STATES.FRONTIER]: styles.frontier,
  [CELL_STATES.PATH]: styles.path,
}

export default function GridView({
  grid, rows, cols,
  currentTool, isRunning,
  startNode, setStartNode,
  endNode, setEndNode,
  onCellChange,
}) {
  const mouseDownRef = useRef(false)
  const lastPaintedRef = useRef(null)

  function paint(r, c, shiftKey) {
    if (isRunning) return

    const lp = lastPaintedRef.current
    if (lp && lp.r === r && lp.c === c) return

    const tool = shiftKey ? 'erase' : currentTool
    const state = grid[r][c]

    if (state === CELL_STATES.START || state === CELL_STATES.END) {
      if (tool !== 'start' && tool !== 'end') return
    }

    if (tool === 'start' && endNode && endNode.r === r && endNode.c === c) return
    if (tool === 'end' && startNode && startNode.r === r && startNode.c === c) return

    lastPaintedRef.current = { r, c }

    if (tool === 'wall') {
      onCellChange(r, c, CELL_STATES.WALL)
    } else if (tool === 'erase') {
      onCellChange(r, c, CELL_STATES.EMPTY)
    } else if (tool === 'start') {
      if (startNode) onCellChange(startNode.r, startNode.c, CELL_STATES.EMPTY)
      setStartNode({ r, c })
      onCellChange(r, c, CELL_STATES.START)
    } else if (tool === 'end') {
      if (endNode) onCellChange(endNode.r, endNode.c, CELL_STATES.EMPTY)
      setEndNode({ r, c })
      onCellChange(r, c, CELL_STATES.END)
    }
  }

  function handleMouseDown(e, r, c) {
    if (isRunning) return
    e.preventDefault()
    mouseDownRef.current = true
    lastPaintedRef.current = null
    paint(r, c, e.shiftKey)
  }

  function handleMouseEnter(e, r, c) {
    if (!mouseDownRef.current || isRunning) return
    paint(r, c, e.shiftKey)
  }

  function handleMouseUp() {
    mouseDownRef.current = false
    lastPaintedRef.current = null
  }

  return (
    <div className={styles.gridArea} onMouseLeave={handleMouseUp} onMouseUp={handleMouseUp}>
      <div
        className={styles.grid}
        style={{
          gridTemplateColumns: `repeat(${cols}, ${CELL}px)`,
          gridTemplateRows: `repeat(${rows}, ${CELL}px)`,
        }}
        role="grid"
        aria-label="Pathfinding grid"
      >
        {grid.map((row, r) =>
          row.map((state, c) => (
            <div
              key={`${r}-${c}`}
              className={`${styles.cell} ${CELL_CLASS[state] || styles.empty}`}
              onMouseDown={e => handleMouseDown(e, r, c)}
              onMouseEnter={e => handleMouseEnter(e, r, c)}
              role="gridcell"
              aria-label={`Row ${r + 1}, column ${c + 1}`}
            >
              {state === CELL_STATES.START && <span className={styles.nodeLabel}>S</span>}
              {state === CELL_STATES.END && <span className={styles.nodeLabel}>E</span>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
