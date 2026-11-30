/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function(nums) {
    const ans = [];
    const freq = new Array(101).fill(0);

    for(let num of nums){
        freq[num]++;
    }

    let allZero = false;

    while(!allZero){
        allZero = true;
        for(let i=1; i<freq.length; i++){
            if(freq[i]!=0){
                ans.push(i);
                allZero = false;
                freq[i]--;
            }
        }
    }

    return ans;
};