import { useState, useEffect, useRef, useCallback } from 'react'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import GridView from './components/GridView.jsx'
import StatusBar from './components/StatusBar.jsx'
import { useGrid } from './hooks/useGrid.js'
import { useAnimation } from './hooks/useAnimation.js'
import { dijkstra } from './algorithms/dijkstra.js'
import { astar } from './algorithms/astar.js'
import { bfs, dfs, greedy } from './algorithms/bfsDfsGreedy.js'
import { generateRandomMaze, generateRecursiveMaze, generateSpiralMaze } from './utils/mazeUtils.js'
import { countWalls } from './utils/gridUtils.js'
import styles from './App.module.css'

const SPEED_DELAYS = [60, 25, 12, 4, 0]

export default function App() {
  const containerRef = useRef(null)
  const {
    grid, setGrid,
    startNode, setStartNode,
    endNode, setEndNode,
    rows, cols, wallCount,
    initGrid, updateCell, clearPath, clearAll,
  } = useGrid(containerRef)

  const [algo, setAlgo] = useState('dijkstra')
  const [currentTool, setCurrentTool] = useState('wall')
  const [speed, setSpeed] = useState(4)
  const [isRunning, setIsRunning] = useState(false)
  const [status, setStatus] = useState({ message: 'Draw walls, set start/end, then click Visualize.', state: 'idle' })
  const [stats, setStats] = useState({ visited: '—', pathLen: '—', time: '—', walls: 0 })

  const { animate, stop, isRunningRef } = useAnimation(setGrid)

  const handleClearPath = useCallback(() => {
    stop()
    setIsRunning(false)
    clearPath()
    setStats(prev => ({ ...prev, visited: '—', pathLen: '—', time: '—' }))
    setStatus({ message: 'Path cleared. Ready.', state: 'idle' })
  }, [stop, clearPath])

  const handleRun = useCallback(() => {
    if (isRunning || !startNode || !endNode) {
      if (!startNode || !endNode) setStatus({ message: 'Place a start and end node first.', state: 'idle' })
      return
    }

    handleClearPath()

    const t0 = performance.now()
    let result
    if (algo === 'dijkstra') result = dijkstra(grid, startNode, endNode, rows, cols)
    else if (algo === 'astar') result = astar(grid, startNode, endNode, rows, cols)
    else if (algo === 'bfs') result = bfs(grid, startNode, endNode, rows, cols)
    else if (algo === 'dfs') result = dfs(grid, startNode, endNode, rows, cols)
    else if (algo === 'greedy') result = greedy(grid, startNode, endNode, rows, cols)
    const elapsed = (performance.now() - t0).toFixed(1)

    setIsRunning(true)
    setStatus({ message: 'Visualizing…', state: 'running' })

    const { visited, path } = result
    const delay = SPEED_DELAYS[speed - 1]

    animate(visited, path, delay, () => {
      setIsRunning(false)
      const found = path.length > 0
      setStatus({
        message: found
          ? `Found! Path: ${path.length} nodes, ${visited.length} visited.`
          : 'No path found — the end is unreachable.',
        state: found ? 'done' : 'no-path',
      })
      setStats({ visited: visited.length, pathLen: found ? path.length : '—', time: elapsed, walls: countWalls(grid) })
    })
  }, [isRunning, startNode, endNode, grid, algo, speed, rows, cols, animate, handleClearPath])

  const handleClearAll = useCallback(() => {
    stop()
    setIsRunning(false)
    clearAll()
    setStats({ visited: '—', pathLen: '—', time: '—', walls: 0 })
    setStatus({ message: 'All cleared. Draw walls and visualize.', state: 'idle' })
  }, [stop, clearAll])

  const handleGenerateMaze = useCallback((type) => {
    if (isRunning) return
    stop()
    let newGrid
    if (type === 'random') newGrid = generateRandomMaze(grid, rows, cols, startNode, endNode)
    else if (type === 'recursive') newGrid = generateRecursiveMaze(rows, cols, startNode, endNode)
    else if (type === 'spiral') newGrid = generateSpiralMaze(rows, cols, startNode, endNode)
    setGrid(newGrid)
    setStats(prev => ({ ...prev, visited: '—', pathLen: '—', time: '—', walls: countWalls(newGrid) }))
    setStatus({ message: 'Maze generated. Click Visualize!', state: 'idle' })
  }, [isRunning, stop, grid, rows, cols, startNode, endNode, setGrid])

  const handleCellChange = useCallback((r, c, value) => {
    updateCell(r, c, value)
  }, [updateCell])

  // Init grid on mount and resize
  useEffect(() => {
    initGrid()
  }, [initGrid])

  useEffect(() => {
    const handleResize = () => {
      if (!isRunningRef.current) {
        clearTimeout(window._resizeT)
        window._resizeT = setTimeout(initGrid, 300)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [initGrid, isRunningRef])

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e) => {
      if (e.code === 'Space' && !e.target.matches('input, select, textarea')) {
        e.preventDefault()
        if (!isRunning) handleRun()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isRunning, handleRun])

  const displayStats = { ...stats, walls: wallCount }

  return (
    <div className={styles.app}>
      <Header
        algo={algo}
        setAlgo={setAlgo}
        isRunning={isRunning}
        onRun={handleRun}
        onClearPath={handleClearPath}
        onClearAll={handleClearAll}
      />
      <div className={styles.main}>
        <Sidebar
          currentTool={currentTool}
          setTool={setCurrentTool}
          speed={speed}
          setSpeed={setSpeed}
          stats={displayStats}
          onGenerateMaze={handleGenerateMaze}
          isRunning={isRunning}
        />
        <div className={styles.canvasWrapper} ref={containerRef}>
          {grid.length > 0 && (
            <GridView
              grid={grid}
              rows={rows}
              cols={cols}
              currentTool={currentTool}
              isRunning={isRunning}
              startNode={startNode}
              setStartNode={setStartNode}
              endNode={endNode}
              setEndNode={setEndNode}
              onCellChange={handleCellChange}
            />
          )}
        </div>
      </div>
      <StatusBar message={status.message} state={status.state} />
    </div>
  )
}
