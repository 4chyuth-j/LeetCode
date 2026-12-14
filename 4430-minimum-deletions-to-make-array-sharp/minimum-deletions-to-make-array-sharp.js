/**
 * @param {number[]} nums
 * @return {number}
 */
var minDeletions = function(nums) {
    const res = [];
    res.push(nums[0]);

    for(let num of nums){
        let n = res.length;
        if(res[n-1]!==num) res.push(num);
    }

    return nums.length-res.length;
};