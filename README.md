# Visual Coding Showcase (`enecore-lab/visual-coding-showcase`)

A zero-dependency collection of interactive browser engineering demos demonstrating decoupled numerical/algorithmic kernels, high-DPR Canvas 2D & native SVG rendering, and deterministic Node.js automated verification.

## Included Demos
1. **Double Pendulum & Phase-Space Chaos Lab** (`demos/harmonic-pendulum-lab/`): Fixed-step RK4 Lagrangian dynamics solver (`src/pendulum_rk4.js`) with total mechanical energy conservation monitoring, real-time trajectory trail, and interactive initial-angle / damping controls.
2. **Native SVG Sorting Algorithm Studio** (`demos/svg-sorting-visualizer/`): Deterministic step-trace generator (`src/sort_engine.js`) for QuickSort, MergeSort, and HeapSort with SVG bar choreography, comparison/swap counters, and timeline scrubbing.

## Clean-Environment Launch
```bash
python -m http.server 8080
```
Open `http://127.0.0.1:8080/` in any modern browser (Chrome / Edge / Firefox >= 120). Zero npm packages, zero build step, zero external CDNs.

## Automated Verification
```bash
node tests/verify_all.mjs
```

## License
- Source code: **MIT License**
- Documentation & visual specifications: **CC0 1.0 Universal**
