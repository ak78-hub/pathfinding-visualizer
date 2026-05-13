import { getNeighbors, reconstructPath } from './dijkstra.js'

function heuristic(r1, c1, r2, c2) {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2)
}

export function astar(grid, startNode, endNode, ROWS, COLS) {
  const g = Array.from({ length: ROWS }, () => new Array(COLS).fill(Infinity))
  const f = Array.from({ length: ROWS }, () => new Array(COLS).fill(Infinity))
  const prev = Array.from({ length: ROWS }, () => new Array(COLS).fill(null))
  g[startNode.r][startNode.c] = 0
  f[startNode.r][startNode.c] = heuristic(startNode.r, startNode.c, endNode.r, endNode.c)

  const visited = []
  const open = new Set()
  open.add(`${startNode.r},${startNode.c}`)
  const pq = [{ r: startNode.r, c: startNode.c, f: f[startNode.r][startNode.c] }]
  const closed = new Set()

  while (pq.length) {
    pq.sort((a, b) => a.f - b.f)
    const { r, c } = pq.shift()
    const key = `${r},${c}`
    if (closed.has(key)) continue
    closed.add(key)
    open.delete(key)
    if (grid[r][c] !== 2 && grid[r][c] !== 3) visited.push([r, c, 'visited'])
    if (r === endNode.r && c === endNode.c) break
    for (const [nr, nc] of getNeighbors(r, c, grid, ROWS, COLS)) {
      const nkey = `${nr},${nc}`
      if (closed.has(nkey)) continue
      const tentG = g[r][c] + 1
      if (tentG < g[nr][nc]) {
        prev[nr][nc] = [r, c]
        g[nr][nc] = tentG
        f[nr][nc] = tentG + heuristic(nr, nc, endNode.r, endNode.c)
        if (!open.has(nkey)) {
          open.add(nkey)
          pq.push({ r: nr, c: nc, f: f[nr][nc] })
          if (grid[nr][nc] !== 2 && grid[nr][nc] !== 3) visited.push([nr, nc, 'frontier'])
        }
      }
    }
  }
  return { visited, path: reconstructPath(prev, startNode, endNode) }
}
