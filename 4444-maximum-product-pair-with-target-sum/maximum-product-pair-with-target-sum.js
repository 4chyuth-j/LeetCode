/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var maxProductPair = function(nums, target) {
    let res = [-1,-1];
    let max = -Infinity;
    for(let i=0; i<nums.length; i++){
        for(let j=0; j<nums.length; j++){
            let prod = nums[i] * nums[j];
            if(nums[i] + nums[j] == target && nums[i] > nums[j] && prod>max){
                res = [i,j];
                max = prod;
            }
        }
    }

    return res;
};