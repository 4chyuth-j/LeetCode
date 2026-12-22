/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    
    const freq = new Array(26).fill(0);
    for(let c of s){
        freq[c.charCodeAt(0)-97]++;
    }

    const distChar = [];

    for(let count of freq){
        if(count>0) distChar.push(count);
    }

    let extraCount = distChar.length-k;

    let count = 0;

    distChar.sort((a,b)=>a-b);

    for(let i=0; i<extraCount; i++){
        count+=distChar[i];
    }

    return count;
};