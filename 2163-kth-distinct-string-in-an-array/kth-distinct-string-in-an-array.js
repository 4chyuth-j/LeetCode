/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const map = new Map();
    for(let elem of arr){
        map.set(elem,(map.get(elem)||0)+1 );
    }
    
    for(let [key,val] of map){
        if(val===1 && k===1) return key;

        if(val===1) k--;
    }

    return "";
};