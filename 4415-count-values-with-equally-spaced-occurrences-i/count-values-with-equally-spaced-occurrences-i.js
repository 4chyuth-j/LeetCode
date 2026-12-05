/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function(nums) {
    const freq = new Array(101).fill(0);
    let count = 0;

    for(let num of nums){
        freq[num]++;
    }


    for(let i=1; i<=freq.length; i++){
        if(freq[i]===3){
            let ind = [];
            for(let j=0; j<nums.length; j++){
                if(nums[j]===i){
                    ind.push(j);
                }
            }

            if((ind[1]-ind[0])===(ind[2]-ind[1])) count++;
        }
    }

    return count;
};