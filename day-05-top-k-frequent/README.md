# Day 05 — Top K Frequent Elements (`Bucket Sort Floors`)

> **Pattern:** Arrays & Hashing  
> **DM Keyword:** `TOPKFREQ`  
> **LeetCode:** [347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)  
> **Pattern Question:** *"Max frequency cannot exceed array size `N` — need Top K frequent items without sorting?"*

---

## Complexity Upgrade

- **Sort Frequency Counts:** `O(n log n)` Time — counting frequencies and sorting pairs → **Sorting Banned / Slower**
- **Optimal (`Frequency Bucket Sort`):** **`O(n)` Time** | **`O(n)` Space** *(use frequency as the bucket index and sweep from Floor `N` down to `1`)*

---

## Dry Run (`nums = [1, 1, 1, 2, 2, 3], k = 2`)

1. Count frequencies in a HashMap: `count = {1: 3, 2: 2, 3: 1}`.
2. Allocate `buckets` for Floors `0..len(nums)` (`0..6`), because no element can appear more than `N = 6` times.
3. Drop each `(num, freq)` onto its exact frequency floor:
   - `buckets[3] = [1]`
   - `buckets[2] = [2]`
   - `buckets[1] = [3]`
4. Walk top-down (`f = 6 -> 1`): pick `[1]` on Floor `3`, then `[2]` on Floor `2` → `len(res) == k == 2` → return **`[1, 2]`**.

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family)
- [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)
- [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)
- [1. Two Sum](https://leetcode.com/problems/two-sum/)

![Top K Frequent Elements Cheat Sheet](./cheat-sheet.png)
