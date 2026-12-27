import assert from "node:assert/strict";
import { stepRK4, computeEnergy } from "../demos/harmonic-pendulum-lab/src/pendulum_rk4.js";
import { generateSortTrace } from "../demos/svg-sorting-visualizer/src/sort_engine.js";

// 1. Verify RK4 double-pendulum energy conservation (undamped)
const params = { m1: 1, m2: 1, l1: 1.2, l2: 1.2, g: 9.81, damping: 0 };
let s = { th1: 1.6, w1: 0, th2: 1.1, w2: 0 };
const e0 = computeEnergy(s, params).total;
for (let i = 0; i < 2000; i++) s = stepRK4(s, params, 0.002);
const e1 = computeEnergy(s, params).total;
const drift = Math.abs(e1 - e0);
assert.ok(drift < 1e-4, `RK4 energy drift too high: ${drift}`);
console.log(`[PASS] pendulum_rk4_energy_conservation (drift=${drift.toExponential(2)} J)`);

// 2. Verify damped energy decay
const dampParams = { ...params, damping: 0.15 };
let sd = { th1: 1.6, w1: 0, th2: 1.1, w2: 0 };
for (let i = 0; i < 500; i++) sd = stepRK4(sd, dampParams, 0.004);
assert.ok(computeEnergy(sd, dampParams).total < e0, "damped energy should strictly decrease");
console.log("[PASS] pendulum_damped_energy_decay");

// 3. Verify QuickSort, MergeSort, HeapSort sorted output & permutation invariance
const sample = [42, 17, 88, 9, 63, 25, 74, 31, 95, 12, 58, 49, 81, 6, 37, 68];
const expected = [...sample].sort((a, b) => a - b);
for (const algo of ["quicksort", "mergesort", "heapsort"]) {
  const tr = generateSortTrace(sample, algo);
  assert.deepEqual(tr.finalArray, expected, `${algo} output mismatch`);
  assert.ok(tr.steps.length > 1 && tr.comparisons > 0);
  console.log(`[PASS] ${algo}_verified (steps=${tr.steps.length}, cmp=${tr.comparisons}, swaps=${tr.swaps})`);
}
console.log("ALL 5 PORTFOLIO VERIFICATION CHECKS PASSED.");
