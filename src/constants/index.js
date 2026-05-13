export const CELL_SIZE = 22;

export const CELL_STATES = {
  EMPTY: 0,
  WALL: 1,
  START: 2,
  END: 3,
  VISITED: 4,
  FRONTIER: 5,
  PATH: 6,
};

export const TOOLS = {
  WALL: 'wall',
  START: 'start',
  END: 'end',
  ERASE: 'erase',
};

export const ALGORITHMS = [
  { value: 'dijkstra', label: "Dijkstra's", guaranteed: true },
  { value: 'astar', label: 'A* Search', guaranteed: true },
  { value: 'bfs', label: 'Breadth-First', guaranteed: true },
  { value: 'dfs', label: 'Depth-First', guaranteed: false },
  { value: 'greedy', label: 'Greedy BFS', guaranteed: false },
];

export const MAZE_TYPES = [
  { value: 'recursive', label: 'Recursive Division' },
  { value: 'random', label: 'Random Walls (30%)' },
  { value: 'spiral', label: 'Spiral Pattern' },
];

export const SPEED_OPTIONS = [
  { label: 'Slowest', delay: 60 },
  { label: 'Slow', delay: 25 },
  { label: 'Medium', delay: 12 },
  { label: 'Fast', delay: 4 },
  { label: 'Instant', delay: 0 },
];

export const COLORS = {
  [CELL_STATES.EMPTY]:    '#1a1e28',
  [CELL_STATES.WALL]:     '#252a38',
  [CELL_STATES.START]:    '#3ddc97',
  [CELL_STATES.END]:      '#ff5d5d',
  [CELL_STATES.VISITED]:  '#3d2e6e',
  [CELL_STATES.FRONTIER]: '#7b4f9e',
  [CELL_STATES.PATH]:     '#ffd166',
};
