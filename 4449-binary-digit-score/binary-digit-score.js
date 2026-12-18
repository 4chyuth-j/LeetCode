/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var calculateScore = function(a, b) {
    let s1 = getSetbit(a.toString(2));
    let s2 = getSetbit(b.toString(2));
    let score;
    if(s1>=s2){
        score = s1*s2;
    } else {
        score = Math.floor(s2/s1);
    }

    return score;
};

function getSetbit(b){
    let count = 0;
    for(let c of b){
        if(c==="1") count++;
    }

    return count;
}