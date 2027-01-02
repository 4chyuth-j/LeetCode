/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let first = -Infinity;
    let second = first;

    for(let c of s){
        let num = Number(c);
        if(num!==NaN){
            if(num>first){
                second = first;
                first = num;
            } else if(num!==first && num>second){
                second = num;
            }
        }
    }

    return second!==-Infinity? second:-1;
};