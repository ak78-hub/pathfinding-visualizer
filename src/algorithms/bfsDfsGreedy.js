import { getNeighbors, reconstructPath } from './dijkstra.js'

function heuristic(r1, c1, r2, c2) {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2)
}

export function bfs(grid, startNode, endNode, ROWS, COLS) {
  const visited = []
  const prev = Array.from({ length: ROWS }, () => new Array(COLS).fill(null))
  const seen = new Set()
  const queue = [[startNode.r, startNode.c]]
  seen.add(`${startNode.r},${startNode.c}`)

  while (queue.length) {
    const [r, c] = queue.shift()
    if (grid[r][c] !== 2 && grid[r][c] !== 3) visited.push([r, c, 'visited'])
    if (r === endNode.r && c === endNode.c) break
    for (const [nr, nc] of getNeighbors(r, c, grid, ROWS, COLS)) {
      const key = `${nr},${nc}`
      if (!seen.has(key)) {
        seen.add(key)
        prev[nr][nc] = [r, c]
        queue.push([nr, nc])
        if (grid[nr][nc] !== 2 && grid[nr][nc] !== 3) visited.push([nr, nc, 'frontier'])
      }
    }
  }
  return { visited, path: reconstructPath(prev, startNode, endNode) }
}

export function dfs(grid, startNode, endNode, ROWS, COLS) {
  const visited = []
  const prev = Array.from({ length: ROWS }, () => new Array(COLS).fill(null))
  const seen = new Set()
  const stack = [[startNode.r, startNode.c]]

  while (stack.length) {
    const [r, c] = stack.pop()
    const key = `${r},${c}`
    if (seen.has(key)) continue
    seen.add(key)
    if (grid[r][c] !== 2 && grid[r][c] !== 3) visited.push([r, c, 'visited'])
    if (r === endNode.r && c === endNode.c) break
    for (const [nr, nc] of getNeighbors(r, c, grid, ROWS, COLS)) {
      const nkey = `${nr},${nc}`
      if (!seen.has(nkey)) {
        prev[nr][nc] = [r, c]
        stack.push([nr, nc])
        if (grid[nr][nc] !== 2 && grid[nr][nc] !== 3) visited.push([nr, nc, 'frontier'])
      }
    }
  }
  return { visited, path: reconstructPath(prev, startNode, endNode) }
}

export function greedy(grid, startNode, endNode, ROWS, COLS) {
  const visited = []
  const prev = Array.from({ length: ROWS }, () => new Array(COLS).fill(null))
  const seen = new Set()
  const open = new Set()
  open.add(`${startNode.r},${startNode.c}`)
  const pq = [{ r: startNode.r, c: startNode.c, h: heuristic(startNode.r, startNode.c, endNode.r, endNode.c) }]

  while (pq.length) {
    pq.sort((a, b) => a.h - b.h)
    const { r, c } = pq.shift()
    const key = `${r},${c}`
    if (seen.has(key)) continue
    seen.add(key)
    if (grid[r][c] !== 2 && grid[r][c] !== 3) visited.push([r, c, 'visited'])
    if (r === endNode.r && c === endNode.c) break
    for (const [nr, nc] of getNeighbors(r, c, grid, ROWS, COLS)) {
      const nkey = `${nr},${nc}`
      if (!seen.has(nkey)) {
        prev[nr][nc] = [r, c]
        pq.push({ r: nr, c: nc, h: heuristic(nr, nc, endNode.r, endNode.c) })
        if (grid[nr][nc] !== 2 && grid[nr][nc] !== 3) visited.push([nr, nc, 'frontier'])
      }
    }
  }
  return { visited, path: reconstructPath(prev, startNode, endNode) }
}
