export const CELL = 22

export const CELL_STATES = {
  EMPTY: 0,
  WALL: 1,
  START: 2,
  END: 3,
  VISITED: 4,
  FRONTIER: 5,
  PATH: 6,
}

export const COLORS = {
  0: '#1a1e28',
  1: '#252a38',
  2: '#3ddc97',
  3: '#ff5d5d',
  4: '#3d2e6e',
  5: '#7b4f9e',
  6: '#ffd166',
}

export function createEmptyGrid(ROWS, COLS) {
  return Array.from({ length: ROWS }, () => new Array(COLS).fill(0))
}

export function computeGridDimensions(containerWidth, containerHeight) {
  const cols = Math.max(20, Math.min(Math.floor((containerWidth - 32) / CELL), 60))
  const rows = Math.max(12, Math.min(Math.floor((containerHeight - 32) / CELL), 36))
  return { rows, cols }
}

export function countWalls(grid) {
  return grid.reduce((acc, row) => acc + row.filter(c => c === 1).length, 0)
}
