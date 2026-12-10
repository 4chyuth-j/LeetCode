/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let map = new Map();

    for(let i=0; i<nums.length; i++){
        map.set(nums[i],i);
    }

    for(let [oldVal, newVal] of operations){
        let ind = map.get(oldVal);

        nums[ind] = newVal;

        map.delete(oldVal);
        map.set(newVal,ind);
    }


    return nums;

};