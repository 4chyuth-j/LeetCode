/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function(nums) {
    let set = new Set(nums);
    for(let num of nums){

        let rev = getReverse(num);

        if(!set.has(rev)) return num;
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