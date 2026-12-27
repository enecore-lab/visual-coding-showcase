// Pure deterministic sorting step-trace engine for SVG visualizer
export function generateSortTrace(inputArr, algo = "quicksort") {
  const arr = [...inputArr];
  const steps = [{ array: [...arr], active: [], comparisons: 0, swaps: 0 }];
  let comparisons = 0;
  let swaps = 0;

  const snap = (active = []) => {
    steps.push({ array: [...arr], active, comparisons, swaps });
  };

  if (algo === "quicksort") {
    function qs(lo, hi) {
      if (lo >= hi) return;
      const pivot = arr[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        comparisons++;
        if (arr[j] <= pivot) {
          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            snap([i, j]);
          }
          i++;
        }
      }
      if (i !== hi) {
        [arr[i], arr[hi]] = [arr[hi], arr[i]];
        swaps++;
        snap([i, hi]);
      }
      qs(lo, i - 1);
      qs(i + 1, hi);
    }
    qs(0, arr.length - 1);
  } else if (algo === "mergesort") {
    function ms(lo, hi) {
      if (lo >= hi) return;
      const mid = (lo + hi) >> 1;
      ms(lo, mid);
      ms(mid + 1, hi);
      const tmp = [];
      let i = lo, j = mid + 1;
      while (i <= mid && j <= hi) {
        comparisons++;
        if (arr[i] <= arr[j]) tmp.push(arr[i++]);
        else tmp.push(arr[j++]);
      }
      while (i <= mid) tmp.push(arr[i++]);
      while (j <= hi) tmp.push(arr[j++]);
      for (let k = 0; k < tmp.length; k++) {
        arr[lo + k] = tmp[k];
        swaps++;
        snap([lo + k]);
      }
    }
    ms(0, arr.length - 1);
  } else if (algo === "heapsort") {
    function siftDown(n, i) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n) { comparisons++; if (arr[l] > arr[largest]) largest = l; }
      if (r < n) { comparisons++; if (arr[r] > arr[largest]) largest = r; }
      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        swaps++;
        snap([i, largest]);
        siftDown(n, largest);
      }
    }
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) siftDown(arr.length, i);
    for (let i = arr.length - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      swaps++;
      snap([0, i]);
      siftDown(i, 0);
    }
  }
  return { finalArray: arr, steps, comparisons, swaps };
}
