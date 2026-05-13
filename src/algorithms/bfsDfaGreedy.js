import { CELL_STATES } from '../constants';
import { getNeighbors } from '../utils/gridUtils';

function reconstructPath(prev, start, end) {
  const path = [];
  let cur = [end.r, end.c];
  while (cur && !(cur[0] === start.r && cur[1] === start.c)) {
    path.unshift(cur);
    cur = prev[cur[0]][cur[1]];
    if (!cur) return [];
  }
  return path;
}

export function bfs(grid, start, end, rows, cols) {
  const prev = Array.from({ length: rows }, () => new Array(cols).fill(null));
  const visited = [];
  const seen = new Set([`${start.r},${start.c}`]);
  const queue = [[start.r, start.c]];

  while (queue.length) {
    const [r, c] = queue.shift();
    const state = grid[r][c];
    if (state !== CELL_STATES.START && state !== CELL_STATES.END) {
      visited.push([r, c, 'visited']);
    }
    if (r === end.r && c === end.c) break;

    for (const [nr, nc] of getNeighbors(r, c, rows, cols, grid)) {
      const key = `${nr},${nc}`;
      if (!seen.has(key)) {
        seen.add(key);
        prev[nr][nc] = [r, c];
        queue.push([nr, nc]);
        const nstate = grid[nr][nc];
        if (nstate !== CELL_STATES.START && nstate !== CELL_STATES.END) {
          visited.push([nr, nc, 'frontier']);
        }
      }
    }
  }

  return { visited, path: reconstructPath(prev, start, end) };
}

export function dfs(grid, start, end, rows, cols) {
  const prev = Array.from({ length: rows }, () => new Array(cols).fill(null));
  const visited = [];
  const seen = new Set();
  const stack = [[start.r, start.c]];

  while (stack.length) {
    const [r, c] = stack.pop();
    const key = `${r},${c}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const state = grid[r][c];
    if (state !== CELL_STATES.START && state !== CELL_STATES.END) {
      visited.push([r, c, 'visited']);
    }
    if (r === end.r && c === end.c) break;

    for (const [nr, nc] of getNeighbors(r, c, rows, cols, grid)) {
      const nkey = `${nr},${nc}`;
      if (!seen.has(nkey)) {
        prev[nr][nc] = [r, c];
        stack.push([nr, nc]);
        const nstate = grid[nr][nc];
        if (nstate !== CELL_STATES.START && nstate !== CELL_STATES.END) {
          visited.push([nr, nc, 'frontier']);
        }
      }
    }
  }

  return { visited, path: reconstructPath(prev, start, end) };
}

export function greedy(grid, start, end, rows, cols) {
  function h(r, c) { return Math.abs(r - end.r) + Math.abs(c - end.c); }
  const prev = Array.from({ length: rows }, () => new Array(cols).fill(null));
  const visited = [];
  const seen = new Set();
  const pq = [{ r: start.r, c: start.c, h: h(start.r, start.c) }];

  while (pq.length) {
    pq.sort((a, b) => a.h - b.h);
    const { r, c } = pq.shift();
    const key = `${r},${c}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const state = grid[r][c];
    if (state !== CELL_STATES.START && state !== CELL_STATES.END) {
      visited.push([r, c, 'visited']);
    }
    if (r === end.r && c === end.c) break;

    for (const [nr, nc] of getNeighbors(r, c, rows, cols, grid)) {
      const nkey = `${nr},${nc}`;
      if (!seen.has(nkey)) {
        prev[nr][nc] = [r, c];
        pq.push({ r: nr, c: nc, h: h(nr, nc) });
        const nstate = grid[nr][nc];
        if (nstate !== CELL_STATES.START && nstate !== CELL_STATES.END) {
          visited.push([nr, nc, 'frontier']);
        }
      }
    }
  }

  return { visited, path: reconstructPath(prev, start, end) };
}
