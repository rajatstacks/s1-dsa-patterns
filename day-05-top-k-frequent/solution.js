function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) {
    count.set(n, (count.get(n) || 0) + 1);
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [n, c] of count.entries()) {
    buckets[c].push(n);
  }

  const res = [];
  for (let f = buckets.length - 1; f > 0; f--) {
    for (const n of buckets[f]) {
      res.push(n);
      if (res.length === k) return res;
    }
  }
  return res;
}
