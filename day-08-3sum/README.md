# Day 08 — 3Sum (`Two Pointers`)

> **Pattern:** Two Pointers (`Sort + Seesaw Walk`)  
> **DM Keyword:** `THREESUM`  
> **LeetCode:** [15. 3Sum](https://leetcode.com/problems/3sum/)  
> **Pattern Question:** *"Ek element fix karke baaki problem ko sorted Two Sum bana sakte hain?"*

---

## Complexity Upgrade

- **Naive (`3 Nested Loops + Set`):** `O(n³)` Time → Exceeds time limit (`TLE`) and creates duplicate triplets
- **Optimal (`Sort Once + Anchor + Two Pointers`):** **`O(n²)` Time** | **`O(1)` Extra Space** *(excluding sort & output)*

---

## Dry Run (`nums = [3, -1, 0, -2, 1, -1]`)

1. **Sort first:** `nums = [-2, -1, -1, 0, 1, 3]` so duplicates sit side by side and order is monotonic.
2. **Fix anchor `i = 1` (`a = -1`):** Set `L = 2` (`-1`) and `R = 5` (`3`).
3. **Seesaw check #1:** `-1 + (-1) + 3 = +1 > 0` → too big, move **`R--`** (`R = 4`, value `1`).
4. **Seesaw check #2:** `-1 + (-1) + 1 = -1 < 0` → too small, move **`L++`** (`L = 3`, value `0`).
5. **Exact match:** `-1 + 0 + 1 = 0` → save **`[-1, 0, 1]`**!
6. **Skip duplicate anchor `i = 2` (`-1 == nums[1]`):** `continue` cleanly so zero duplicate triplets appear.

---

## Solutions

- [Python](./solution.py)
- [C++](./solution.cpp)
- [Java](./solution.java)
- [JavaScript](./solution.js)

---

## Try Next (Same Pattern Family)
- [11. Container With Most Water (Day 09 Preview)](https://leetcode.com/problems/container-with-most-water/)
- [125. Valid Palindrome (Day 07)](https://leetcode.com/problems/valid-palindrome/)
- [1. Two Sum (Day 03)](https://leetcode.com/problems/two-sum/)

![3Sum Cheat Sheet](./cheat-sheet.png)
