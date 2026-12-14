# Day 04 — Group Anagrams (`26-Slot Fingerprint HashMap`)

> **Pattern:** Arrays & Hashing  
> **DM Keyword:** `GROUPANA`  
> **LeetCode:** [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)  
> **Pattern Question:** *"Do these items share a common fingerprint that maps them to the same bucket?"*

---

## Complexity Upgrade

- **Sort Each Word:** `O(m · n log n)` Time — sorting every word of length `n` across `m` strings → **Latency Explodes**
- **Optimal (`26-Slot Fingerprint + HashMap`):** **`O(m · n)` Time** | **`O(m · n)` Space** *(count `a–z` frequencies once per word instead of sorting)*

---

## Dry Run (`strs = ["eat", "tea", "tan", "ate", "nat", "bat"]`)

1. Start with an empty HashMap `res = defaultdict(list)` mapping `tuple(count[26]) -> [words]`.
2. **Scan `"eat"`, `"tea"`, `"ate"`:** Each produces the exact same 26-letter fingerprint `(a:1, e:1, t:1)` → all land in **Bucket 1**: `["eat", "tea", "ate"]`.
3. **Scan `"tan"`, `"nat"`:** Both produce `(a:1, n:1, t:1)` → land in **Bucket 2**: `["tan", "nat"]`.
4. **Scan `"bat"`:** Produces `(a:1, b:1, t:1)` → lands in **Bucket 3**: `["bat"]`.
5. **Return:** `list(res.values())` → `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`.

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
- [347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)

![Group Anagrams Cheat Sheet](./cheat-sheet.png)
