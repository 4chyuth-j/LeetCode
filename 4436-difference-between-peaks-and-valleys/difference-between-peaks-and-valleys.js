/**
 * @param {number[]} nums
 * @return {number}
 */
var peakValleyDifference = function(nums) {
    let peak = 0;
    let valley = 0;

    for(let i=1; i<nums.length-1; i++){
        if((nums[i] > nums[i - 1]) && (nums[i] > nums[i + 1])){
            peak+=nums[i];
        } else if((nums[i] < nums[i - 1]) && (nums[i] < nums[i + 1])){
            valley+=nums[i];
        }
    }

    return peak-valley;
};