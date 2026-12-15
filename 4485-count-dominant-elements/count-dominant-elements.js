/**
 * @param {number[]} nums
 * @return {number}
 */
var countDominantElements = function(nums) {
    if(nums.length==1) return 1;
    let count = 0;
    const n = nums.length;

    for(let i=0; i<n; i++){
        let elemCount = 0;
        let sum = 0;
        if(i>0){
            sum+=nums[i-1];
            elemCount++;
        }

        if(i<n-1){
            sum+=nums[i+1];
            elemCount++;
        }

        const avg = sum/elemCount;

        if(nums[i]>=avg) count++;
    }

    return count;
};