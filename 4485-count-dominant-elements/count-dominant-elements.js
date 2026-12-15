/**
 * @param {number[]} nums
 * @return {number}
 */
var countDominantElements = function(nums) {
    let count = 0;
    const n = nums.length;

    for(let i=0; i<n; i++){
        let neighbours = 0;
        let sum = 0;
        if(i>0){
            sum+=nums[i-1];
            neighbours++;
        }

        if(i<n-1){
            sum+=nums[i+1];
            neighbours++;
        }

        if(nums[i]>=sum/neighbours) count++;
    }

    return count==0? 1: count;
};