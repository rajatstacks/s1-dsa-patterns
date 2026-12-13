# Day 02 — Valid Anagram (`Frequency Array`)

> **Pattern:** Arrays & Hashing  
> **DM Keyword:** `ANAGRAM`  
> **LeetCode:** [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/)  
> **Pattern Question:** *"Were the same characters rearranged?"*

---

## Complexity Upgrade

- **Naive Sorting:** `O(n log n)` Time — sorting both strings wastes time when we only need character frequencies → **Interview Reject**
- **Optimal (`26-Slot Frequency Array`):** **`O(n)` Time** | **`O(1)` Space** *(fixed 26 int slots `a`–`z`)*

---

## Dry Run (`s = "listen"`, `t = "silent"`)

1. Lengths match (`6 == 6`). Initialize `count = [0] * 26`.
2. Scan `s = "listen"`: add `+1` to slots `L, I, S, T, E, N`.
3. Scan `t = "silent"`: subtract `-1` from slots `S, I, L, E, N, T`.
4. End check: **all 26 slots == `0`** → exact anagram! `return True`.

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family)
- [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)
- [1. Two Sum](https://leetcode.com/problems/two-sum/)

![Valid Anagram Cheat Sheet](./cheat-sheet.png)
