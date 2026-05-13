export function dijkstra(grid, startNode, endNode, ROWS, COLS) {
  const dist = Array.from({ length: ROWS }, () => new Array(COLS).fill(Infinity))
  const prev = Array.from({ length: ROWS }, () => new Array(COLS).fill(null))
  dist[startNode.r][startNode.c] = 0
  const visited = []
  const inPQ = new Set()
  const pq = [{ r: startNode.r, c: startNode.c, d: 0 }]
  inPQ.add(`${startNode.r},${startNode.c}`)

  while (pq.length) {
    pq.sort((a, b) => a.d - b.d)
    const { r, c } = pq.shift()
    inPQ.delete(`${r},${c}`)
    const state = grid[r][c]
    if (state !== 2 && state !== 3) visited.push([r, c, 'visited'])
    if (r === endNode.r && c === endNode.c) break
    for (const [nr, nc] of getNeighbors(r, c, grid, ROWS, COLS)) {
      const alt = dist[r][c] + 1
      if (alt < dist[nr][nc]) {
        dist[nr][nc] = alt
        prev[nr][nc] = [r, c]
        const nkey = `${nr},${nc}`
        if (!inPQ.has(nkey)) {
          pq.push({ r: nr, c: nc, d: alt })
          inPQ.add(nkey)
          if (grid[nr][nc] !== 2 && grid[nr][nc] !== 3) visited.push([nr, nc, 'frontier'])
        }
      }
    }
  }
  return { visited, path: reconstructPath(prev, startNode, endNode) }
}

export function getNeighbors(r, c, grid, ROWS, COLS) {
  return [[0,1],[0,-1],[1,0],[-1,0]]
    .map(([dr, dc]) => [r + dr, c + dc])
    .filter(([nr, nc]) => nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] !== 1)
}

export function reconstructPath(prev, startNode, endNode) {
  const path = []
  let cur = [endNode.r, endNode.c]
  while (cur) {
    if (cur[0] === startNode.r && cur[1] === startNode.c) break
    path.unshift(cur)
    cur = prev[cur[0]][cur[1]]
    if (!cur) return []
  }
  return path
}
