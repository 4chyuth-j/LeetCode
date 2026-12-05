/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function(nums) {
    const freq = new Array(101).fill(null).map(()=>[]);
    let count = 0;

    for(let i=0; i<nums.length; i++){
        freq[nums[i]].push(i);
    }

    for(let pos of freq){
        if(pos.length===3 && 
           (pos[1]-pos[0])===(pos[2]-pos[1]) 
        ){
            count++;
        }
    }
   

    return count;
};