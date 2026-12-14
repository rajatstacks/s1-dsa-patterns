from collections import defaultdict


def groupAnagrams(strs: list[str]) -> list[list[str]]:
    res = defaultdict(list)
    for s in strs:
        count = [0] * 26
        for c in s:
            count[ord(c) - 97] += 1
        res[tuple(count)].append(s)
    return list(res.values())


if __name__ == "__main__":
    grouped = groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
    assert sorted(sorted(g) for g in grouped) == [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
    assert groupAnagrams([""]) == [[""]]
    assert groupAnagrams(["a"]) == [["a"]]
    print("All Day 04 Group Anagrams tests passed!")
