def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    pre = 1
    for i in range(n):
        res[i] = pre
        pre *= nums[i]
    post = 1
    for i in range(n - 1, -1, -1):
        res[i] *= post
        post *= nums[i]
    return res


if __name__ == "__main__":
    assert productExceptSelf([1, 2, 3, 4]) == [24, 12, 8, 6]
    assert productExceptSelf([-1, 1, 0, -3, 3]) == [0, 0, 9, 0, 0]
    assert productExceptSelf([0, 0]) == [0, 0]
    assert productExceptSelf([5, 2]) == [2, 5]
    print("All Day 06 Product of Array Except Self tests passed!")
