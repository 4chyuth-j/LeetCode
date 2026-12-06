/**
 * @param {string} s
 * @return {number}
 */
var countValidPrefixes = function(s) {
    let freq = [0,0];
    let res = 0;
    for(let c of s){
        if(c==="0"){
            freq[0]++;
        } else {
            freq[1]++;
        }

        if(Math.abs(freq[0]-freq[1])<=1) res++;
    }

    return res;
};