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

    for(let op of operations){
        let ind = map.get(op[0]);
        map.delete(op[0]);
        map.set(op[1],ind);
    }

    for(let [num,ind] of map){
        nums[ind] = num;
    }

    return nums;

};