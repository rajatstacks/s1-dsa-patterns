# Day 07 — Valid Palindrome (`Two Pointers`)

> **Pattern:** Two Pointers  
> **DM Keyword:** `PALINDROME`  
> **LeetCode:** [125. Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)  
> **Pattern Question:** *"Symmetry check karna hai toh dono ends se andar aao?"*

---

## Complexity Upgrade

- **Naive (`Clean + Reverse Copy`):** `O(n)` Time | `O(n)` Extra Space → Fails strict **`O(1)` Space** constraint
- **Optimal (`In-Place Two Pointers`):** **`O(n)` Time** | **`O(1)` Extra Space**

---

## Dry Run (`s = "Race car!"`)

1. Start `L = 0` (`'R'`) and `R = 8` (`'!'`).
2. `s[8] = '!'` is non-alphanumeric → skip inward to `R = 7` (`'r'`).
3. Compare lowercase: `'R'.lower() == 'r'.lower()` (`'r' == 'r'`) ✓ → step both inward (`L = 1`, `R = 6`).
4. Match `'a' == 'a'` ✓ (`L = 2`, `R = 5`) and `'c' == 'c'` ✓ (`L = 3`, `R = 4`).
5. `s[4] = ' '` is non-alphanumeric → skip inward (`R = 3`).
6. Now `L == R` (`3 == 3`), loop ends → return **`True`** in **`O(1)`** extra space!

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family)
- [15. 3Sum (Day 08 Preview)](https://leetcode.com/problems/3sum/)
- [11. Container With Most Water](https://leetcode.com/problems/container-with-most-water/)
- [167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)

![Valid Palindrome Cheat Sheet](./cheat-sheet.png)
