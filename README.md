# Pathfinding Visualizer

An interactive web application for visualizing popular pathfinding algorithms in real time. This project helps users understand how graph traversal and shortest-path algorithms work by animating node exploration, wall creation, and final shortest path generation on a grid-based interface.

Built with React and Vite, the application provides a clean UI, smooth animations, and support for multiple algorithms and maze generation.

---

## Features

- Interactive grid-based pathfinding visualization
- Real-time animation of algorithm execution
- Support for multiple pathfinding algorithms
- Add and remove walls dynamically
- Drag-and-drop start and target nodes
- Maze generation utilities
- Adjustable visualization speed
- Responsive and modern UI
- Built using React + Vite for fast performance

---

## Algorithms Implemented

### 1. Dijkstra's Algorithm

- Guarantees the shortest path
- Explores nodes based on minimum distance
- Works well for weighted shortest-path problems

### 2. A* (A-Star) Algorithm

- Uses heuristics for faster pathfinding
- More optimized than Dijkstra in many cases
- Guarantees shortest path with admissible heuristics

### 3. Breadth First Search (BFS)

- Explores nodes level-by-level
- Guarantees shortest path in unweighted graphs

### 4. Depth First Search (DFS)

- Explores deeply before backtracking
- Does not guarantee shortest path

### 5. Greedy Best-First Search

- Uses heuristics to move toward the target quickly
- Faster in many cases but does not always produce the shortest path

---

## Tech Stack

### Frontend

- React
- Vite
- JavaScript (ES6+)
- CSS Modules

### Development Tools

- ESLint
- npm

---

## Project Structure

```bash
pathfinding-visualizer/
|-- public/
|   |-- favicon.svg
|   `-- icons.svg
|-- src/
|   |-- algorithms/
|   |   |-- astar.js
|   |   |-- bfsDfsGreedy.js
|   |   |-- bfsDfaGreedy.js
|   |   |-- dijkstra.js
|   |   `-- index.js
|   |-- assets/
|   |   |-- hero.png
|   |   `-- vite.svg
|   |-- components/
|   |   |-- GridView.jsx
|   |   |-- GridView.module.css
|   |   |-- Header.jsx
|   |   |-- Header.module.css
|   |   |-- Sidebar.jsx
|   |   |-- Sidebar.module.css
|   |   |-- StatusBar.jsx
|   |   `-- StatusBar.module.css
|   |-- constants/
|   |   `-- index.js
|   |-- hooks/
|   |   |-- useAnimation.js
|   |   `-- useGrid.js
|   |-- styles/
|   |   `-- global.css
|   |-- utils/
|   |   |-- gridUtils.js
|   |   `-- mazeUtils.js
|   |-- App.jsx
|   |-- App.module.css
|   `-- main.jsx
|-- package.json
`-- vite.config.js
```

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/pathfinding-visualizer.git
```

### 2. Navigate to the Project Folder

```bash
cd pathfinding-visualizer
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

The application will start on:

```bash
http://localhost:5173
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the project for production |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint checks |

---

## How to Use

1. Select a pathfinding algorithm from the sidebar.
2. Place walls by clicking or dragging on the grid.
3. Drag the start and target nodes to different positions.
4. Start visualization.
5. Watch how the algorithm explores nodes and finds the path.
6. Generate mazes for more complex pathfinding scenarios.

---

## Visualization Concepts

The visualizer demonstrates several important computer science concepts:

- Graph traversal
- Heuristic search
- Shortest-path computation
- Queue and stack behavior
- Algorithm efficiency and optimization

---

## Future Improvements

Potential enhancements for the project:

- Weighted nodes support
- Bidirectional search
- Recursive division maze generation
- Algorithm comparison mode
- Mobile optimization
- Dark/light theme toggle
- Performance analytics
- Custom grid sizes

---

## Learning Objectives

This project is useful for:

- Learning graph algorithms visually
- Understanding algorithm efficiency
- Practicing React state management
- Building interactive UI systems
- Improving frontend architecture skills

---



## License

This project is licensed under the MIT License.

---

## Author

Developed by Amrit Kumar.

If you found this project useful, consider giving it a star on GitHub.
