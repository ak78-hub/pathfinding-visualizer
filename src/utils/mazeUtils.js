import { CELL_STATES } from './gridUtils.js'

export function generateRandomMaze(grid, ROWS, COLS, startNode, endNode) {
  const next = grid.map(row => [...row])
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (next[r][c] === CELL_STATES.EMPTY && Math.random() < 0.3) {
        next[r][c] = CELL_STATES.WALL
      }
    }
  }
  next[startNode.r][startNode.c] = CELL_STATES.START
  next[endNode.r][endNode.c] = CELL_STATES.END
  return next
}

export function generateRecursiveMaze(ROWS, COLS, startNode, endNode) {
  const grid = Array.from({ length: ROWS }, () => new Array(COLS).fill(CELL_STATES.WALL))
  grid[startNode.r][startNode.c] = CELL_STATES.EMPTY
  grid[endNode.r][endNode.c] = CELL_STATES.EMPTY

  function carve(r, c) {
    const dirs = [[0, 2], [0, -2], [2, 0], [-2, 0]].sort(() => Math.random() - 0.5)
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc
      if (nr > 0 && nr < ROWS - 1 && nc > 0 && nc < COLS - 1 && grid[nr][nc] === CELL_STATES.WALL) {
        grid[r + dr / 2][c + dc / 2] = CELL_STATES.EMPTY
        grid[nr][nc] = CELL_STATES.EMPTY
        carve(nr, nc)
      }
    }
  }
  carve(1, 1)

  // Clear corridor between start and end
  const sr = startNode.r, sc = startNode.c, ec = endNode.c
  for (let c = sc; c <= ec; c++) {
    if (grid[sr][c] === CELL_STATES.WALL) grid[sr][c] = CELL_STATES.EMPTY
  }

  grid[startNode.r][startNode.c] = CELL_STATES.START
  grid[endNode.r][endNode.c] = CELL_STATES.END
  return grid
}

export function generateSpiralMaze(ROWS, COLS, startNode, endNode) {
  const grid = Array.from({ length: ROWS }, () => new Array(COLS).fill(CELL_STATES.EMPTY))
  let r = 1, c = 1, dr = 0, dc = 1, steps = COLS - 2, stepCount = 0, turns = 0

  for (let i = 0; i < ROWS * COLS * 0.4; i++) {
    if (r > 0 && r < ROWS - 1 && c > 0 && c < COLS - 1 && grid[r][c] === CELL_STATES.EMPTY) {
      grid[r][c] = CELL_STATES.WALL
    }
    r += dr; c += dc; stepCount++
    if (stepCount === steps) {
      stepCount = 0; turns++;
      [dr, dc] = [dc, -dr]
      if (turns % 2 === 0) steps = Math.max(1, steps - 1)
    }
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) break
  }

  grid[startNode.r][startNode.c] = CELL_STATES.START
  grid[endNode.r][endNode.c] = CELL_STATES.END
  return grid
}
