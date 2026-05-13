import { useRef, useCallback } from 'react'
import { CELL_STATES } from '../utils/gridUtils.js'

export function useAnimation(setGrid) {
  const timersRef = useRef([])
  const isRunningRef = useRef(false)

  const stop = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    isRunningRef.current = false
  }, [])

  const animate = useCallback((visited, path, speedDelay, onDone) => {
    stop()
    isRunningRef.current = true
    let i = 0

    const stepVisited = () => {
      if (!isRunningRef.current) return
      if (i >= visited.length) {
        animatePath(path, speedDelay, onDone)
        return
      }
      const batch = speedDelay === 0 ? visited.length : Math.max(1, 3)
      const updates = []
      for (let b = 0; b < batch && i < visited.length; b++, i++) {
        const [r, c, type] = visited[i]
        updates.push({ r, c, val: type === 'frontier' ? CELL_STATES.FRONTIER : CELL_STATES.VISITED })
      }

      setGrid(prev => {
        const next = prev.map(row => [...row])
        for (const { r, c, val } of updates) {
          if (next[r][c] !== CELL_STATES.START && next[r][c] !== CELL_STATES.END) {
            next[r][c] = val
          }
        }
        return next
      })

      const tid = setTimeout(stepVisited, speedDelay)
      timersRef.current.push(tid)
    }

    const animatePath = (path, delay, done) => {
      let j = 0
      const stepPath = () => {
        if (!isRunningRef.current || j >= path.length) {
          isRunningRef.current = false
          done()
          return
        }
        const [r, c] = path[j++]
        setGrid(prev => {
          const next = prev.map(row => [...row])
          if (next[r][c] !== CELL_STATES.START && next[r][c] !== CELL_STATES.END) {
            next[r][c] = CELL_STATES.PATH
          }
          return next
        })
        const tid = setTimeout(stepPath, Math.max(20, delay * 2))
        timersRef.current.push(tid)
      }
      stepPath()
    }

    stepVisited()
  }, [stop, setGrid])

  return { animate, stop, isRunningRef }
}
