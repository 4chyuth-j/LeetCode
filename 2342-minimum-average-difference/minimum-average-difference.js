/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    if(nums.length==1) return 0;
    let firstSum = nums[0];
    let lastSum = null;
    let n = nums.length;
    let res = {
        val:Infinity,
        ind:-1,
    }

    for(let i=1; i<nums.length; i++){
        lastSum +=nums[i];
    }

    for(let i=0; i<n; i++){
        let left = Math.floor(firstSum/(i+1));
        let right = (n-i-1)>0? Math.floor(lastSum/(n-i-1)) : lastSum;
        let val = Math.abs(left-right);

        if(val<res.val){
            res.val = val;
            res.ind = i;
        }

        firstSum+=nums[i+1];
        lastSum-=nums[i+1];
    }

    return res.ind;
};