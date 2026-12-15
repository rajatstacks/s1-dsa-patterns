from collections import Counter


def topKFrequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for n, c in count.items():
        buckets[c].append(n)
    res = []
    for f in range(len(buckets) - 1, 0, -1):
        res.extend(buckets[f])
        if len(res) >= k:
            return res[:k]
    return res


if __name__ == "__main__":
    assert topKFrequent([1, 1, 1, 2, 2, 3], 2) == [1, 2]
    assert topKFrequent([1], 1) == [1]
    assert topKFrequent([-1, -1], 1) == [-1]
    assert sorted(topKFrequent([4, 1, -1, 2, -1, 2, 3], 2)) == [-1, 2]
    print("All Day 05 Top K Frequent Elements tests passed!")
