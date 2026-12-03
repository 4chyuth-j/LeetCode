/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countRotations = function(s, k) {
    let count = 0;

    let str = s;

    for(let i=0; i<s.length; i++){
        let score = 0;
        for(let j=0; j<str.length-1; j++){
            if(str[j]===str[j+1]){
                score++;
            }
        }

        if(score===k) count++;

        str = str.slice(1)+str[0];
    }

    return count;
};