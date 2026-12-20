/**
 * @param {number[]} nums
 * @return {number}
 */
var countConsistent = function(nums) {
    let count = nums.length;
    for(let i=0; i<nums.length; i++){
        let min = nums[i];
        let bitAnd = nums[i];
        for(let j=i+1; j<nums.length; j++){
            min = Math.min(min,nums[j]);
            bitAnd = bitAnd & nums[j];
            if(min==bitAnd)count++;
        }
    }

    return count;
};