import { useState, useCallback, useRef } from 'react'
import { CELL_STATES, createEmptyGrid, computeGridDimensions, countWalls } from '../utils/gridUtils.js'

export function useGrid(containerRef) {
  const [grid, setGrid] = useState([])
  const [startNode, setStartNode] = useState(null)
  const [endNode, setEndNode] = useState(null)
  const [rows, setRows] = useState(0)
  const [cols, setCols] = useState(0)
  const [wallCount, setWallCount] = useState(0)
  const gridRef = useRef([])

  const initGrid = useCallback(() => {
    if (!containerRef.current) return
    const { clientWidth, clientHeight } = containerRef.current
    const { rows: R, cols: C } = computeGridDimensions(clientWidth, clientHeight)

    const newGrid = createEmptyGrid(R, C)
    const start = { r: Math.floor(R / 2), c: 3 }
    const end = { r: Math.floor(R / 2), c: C - 4 }
    newGrid[start.r][start.c] = CELL_STATES.START
    newGrid[end.r][end.c] = CELL_STATES.END

    setRows(R)
    setCols(C)
    setStartNode(start)
    setEndNode(end)
    setGrid(newGrid)
    setWallCount(0)
    gridRef.current = newGrid
  }, [containerRef])

  const updateCell = useCallback((r, c, value) => {
    setGrid(prev => {
      const next = prev.map(row => [...row])
      next[r][c] = value
      gridRef.current = next
      setWallCount(countWalls(next))
      return next
    })
  }, [])

  const setFullGrid = useCallback((newGridOrUpdater) => {
    setGrid(prev => {
      const nextGrid = typeof newGridOrUpdater === 'function'
        ? newGridOrUpdater(prev)
        : newGridOrUpdater

      gridRef.current = nextGrid
      setWallCount(countWalls(nextGrid))
      return nextGrid
    })
  }, [])

  const clearPath = useCallback(() => {
    setGrid(prev => {
      const next = prev.map(row =>
        row.map(cell =>
          cell === CELL_STATES.VISITED || cell === CELL_STATES.FRONTIER || cell === CELL_STATES.PATH
            ? CELL_STATES.EMPTY
            : cell
        )
      )
      gridRef.current = next
      return next
    })
  }, [])

  const clearAll = useCallback((R, C) => {
    const r = R || rows
    const c = C || cols
    const newGrid = createEmptyGrid(r, c)
    const start = { r: Math.floor(r / 2), c: 3 }
    const end = { r: Math.floor(r / 2), c: c - 4 }
    newGrid[start.r][start.c] = CELL_STATES.START
    newGrid[end.r][end.c] = CELL_STATES.END
    setStartNode(start)
    setEndNode(end)
    setGrid(newGrid)
    setWallCount(0)
    gridRef.current = newGrid
  }, [rows, cols])

  return {
    grid, setGrid: setFullGrid,
    startNode, setStartNode,
    endNode, setEndNode,
    rows, cols,
    wallCount,
    gridRef,
    initGrid, updateCell, clearPath, clearAll,
  }
}
