# Day 03 — Two Sum (`Missing Partner HashMap`)

> **Pattern:** Arrays & Hashing  
> **DM Keyword:** `TWOSUM`  
> **LeetCode:** [1. Two Sum](https://leetcode.com/problems/two-sum/)  
> **Pattern Question:** *"Do I need a missing target partner?"*

---

## Complexity Upgrade

- **Naive 2 Nested Loops:** `O(n²)` Time — checks every pair `(i, j)` for `nums[i] + nums[j] == target` → **Time Limit Exceeded**
- **Optimal (`Missing Partner HashMap`):** **`O(n)` Time** | **`O(n)` Space** *(1 single pass with `O(1)` average lookup)*

---

## Dry Run (`nums = [2, 7, 11, 15]`, `target = 9`)

1. Start with an empty HashMap locker `seen = {}` storing `{ value: index }`.
2. **Step 1 (`i = 0`, `num = 2`):** `diff = 9 - 2 = 7`. Is `7` in `seen`? No → store `{ 2: 0 }`.
3. **Step 2 (`i = 1`, `num = 7`):** `diff = 9 - 7 = 2`. Is `2` in `seen`? **Yes (`index = 0`)** → `return [0, 1]`.

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family)
- [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)
- [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/)
- [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)

![Two Sum Cheat Sheet](./cheat-sheet.png)
