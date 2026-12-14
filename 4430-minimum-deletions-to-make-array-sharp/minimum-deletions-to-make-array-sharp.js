/**
 * @param {number[]} nums
 * @return {number}
 */
var minDeletions = function (nums) {
    let lastElem = nums[0];
    let count = 0;

    for (let i=1; i<nums.length; i++) {
        let num = nums[i];
        
        if (lastElem !== num) {
            lastElem = num;
        } else {
            count++;
        }

    }

    return count;
};