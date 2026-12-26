/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let set = new Set();
    for(let num of bulbs){
        if(set.has(num)){
            set.delete(num);
        } else {
            set.add(num);
        }
    }

    return [...set].sort((a,b)=>a-b);
};