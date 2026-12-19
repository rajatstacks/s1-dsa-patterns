function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];

  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1;
    let r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s > 0) {
        r--;
      } else if (s < 0) {
        l++;
      } else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        while (l < r && nums[l] === nums[l - 1]) l++;
      }
    }
  }
  return res;
}

const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
if (
  !eq(threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]) ||
  !eq(threeSum([3, -1, 0, -2, 1, -1]), [[-2, -1, 3], [-1, 0, 1]]) ||
  !eq(threeSum([0, 1, 1]), []) ||
  !eq(threeSum([0, 0, 0, 0]), [[0, 0, 0]]) ||
  !eq(threeSum([-2, 0, 0, 2, 2]), [[-2, 0, 2]])
) {
  throw new Error('Day 08 3Sum JS test failed!');
}
console.log('All Day 08 3Sum JS tests passed!');
