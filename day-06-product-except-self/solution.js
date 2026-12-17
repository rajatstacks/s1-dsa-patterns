function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let pre = 1;
  for (let i = 0; i < n; i++) {
    res[i] = pre;
    pre *= nums[i];
  }
  let post = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= post;
    post *= nums[i];
  }
  return res;
}

const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

if (
  !eq(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]) ||
  !eq(productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]) ||
  !eq(productExceptSelf([0, 0]), [0, 0]) ||
  !eq(productExceptSelf([5, 2]), [2, 5])
) {
  throw new Error('Day 06 Product of Array Except Self JS test failed!');
}
console.log('All Day 06 Product of Array Except Self JS tests passed!');
