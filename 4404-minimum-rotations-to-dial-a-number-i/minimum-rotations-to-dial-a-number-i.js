/**
 * @param {string} s
 * @return {number}
 */
var minRotations = function(s) {
    let steps = 0;
    let start = 0;
    for(let c of s){
        let d = Math.abs(c-start);
        steps += Math.min(d,10-d);
        start = Number(c);
    }

    return steps;
};