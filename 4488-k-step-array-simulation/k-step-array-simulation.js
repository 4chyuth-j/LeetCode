/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function (nums, k) {
    let n = nums.length;
    while (k > 0) {
        const updated = [...nums];
        for (let i = 0; i < n; i++) {
            if (i > 0 && nums[i] > nums[i - 1]) {
                updated[i] += 1;
            }

            if (i < n - 1 && nums[i] <= nums[i + 1]) {
                updated[i] -= 1;
            }
        }
        nums = [...updated];
        k--;
    }

    return nums;
};