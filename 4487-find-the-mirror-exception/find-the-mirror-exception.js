/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function(nums) {
    let set = new Set(nums);
    let seen = new Set();
    for(let num of nums){
        if(seen.has(num)) continue;

        let rev = getReverse(num);

        if(!set.has(rev)) return num;

        seen.add(num);
    }

    return -1;
};

function getReverse(num){
    let rev = 0;
    while(num>0){
        let dig = num%10;
        rev = rev*10+dig;
        num = Math.floor(num/10);
    }

    return rev;
}