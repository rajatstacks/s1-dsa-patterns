# Day 06 — Product of Array Except Self (`Prefix x Suffix`)

> **Pattern:** Arrays & Hashing (Level 1 Finale)  
> **DM Keyword:** `PREFIXPROD`  
> **LeetCode:** [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)  
> **Pattern Question:** *"Product except self without division (`/`), handling zeros cleanly?"*

---

## Complexity Upgrade

- **Brute Force (`2 Nested Loops`):** `O(n²)` Time → **TLE** on large arrays
- **Total Product / `nums[i]`:** Banned by problem (`/` operator disallowed + crashes on `0` with `ZeroDivisionError`)
- **Optimal (`2-Pass Prefix x Suffix In-Place`):** **`O(n)` Time** | **`O(1)` Extra Space** *(output array `res` does not count as extra space)*

---

## Dry Run (`nums = [1, 2, 3, 4]`)

1. Initialize `res = [1, 1, 1, 1]`.
2. **Pass 1 (`Left -> Right`, Prefix Product):** store `pre` before index `i`, then update `pre *= nums[i]`:
   - `i = 0 (1)`: `res[0] = 1`, `pre = 1 * 1 = 1`
   - `i = 1 (2)`: `res[1] = 1`, `pre = 1 * 2 = 2`
   - `i = 2 (3)`: `res[2] = 2`, `pre = 2 * 3 = 6`
   - `i = 3 (4)`: `res[3] = 6`, `pre = 6 * 4 = 24`
   - After Pass 1: **`res = [1, 1, 2, 6]`**
3. **Pass 2 (`Right -> Left`, Suffix Multiply):** multiply `res[i] *= post`, then update `post *= nums[i]`:
   - `i = 3 (4)`: `res[3] = 6 * 1 = 6`, `post = 1 * 4 = 4`
   - `i = 2 (3)`: `res[2] = 2 * 4 = 8`, `post = 4 * 3 = 12`
   - `i = 1 (2)`: `res[1] = 1 * 12 = 12`, `post = 12 * 2 = 24`
   - `i = 0 (1)`: `res[0] = 1 * 24 = 24`, `post = 24 * 1 = 24`
   - Return **`[24, 12, 8, 6]`** (handles zeros automatically without division!).

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family + Next Tier)
- [347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)
- [125. Valid Palindrome (Day 07 Preview — Two Pointers)](https://leetcode.com/problems/valid-palindrome/)
- [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)

![Product of Array Except Self Cheat Sheet](./cheat-sheet.png)
