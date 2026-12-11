# Day 01 — Contains Duplicate (`HashSet`)

> **Pattern:** Arrays & Hashing  
> **DM Keyword:** `HASHSET`  
> **LeetCode:** [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)  
> **Pattern Question:** *"Have I seen this before?"*

---

## Complexity Upgrade

- **Brute Force (2 Loops):** `O(n²)` Time — at `n = 100,000`, that's `~5,000,000,000` checks → **Time Limit Exceeded (TLE)**
- **Optimal (`HashSet`):** **`O(n)` Time** | **`O(n)` Space**

---

## Dry Run (`nums = [3, 1, 4, 1, 5]`)

1. Start with an empty `seen = set()`.
2. `3` → not in `seen` → add `3` → `{3}`
3. `1` → not in `seen` → add `1` → `{3, 1}`
4. `4` → not in `seen` → add `4` → `{3, 1, 4}`
5. `1` → **already in `seen`!** → instant `O(1)` match → `return True`

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family)
- [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/)
- [1. Two Sum](https://leetcode.com/problems/two-sum/)

![Contains Duplicate Cheat Sheet](./cheat-sheet.png)
