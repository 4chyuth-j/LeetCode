/**
 * @param {string} s
 * @return {string}
 */
var majorityFrequencyGroup = function(s) {
    let frequency = new Array(26).fill(0);

    for(let c of s){
        frequency[c.charCodeAt(0)-97]++;
    }

    let map = new Map();

    for(let i=0; i<frequency.length; i++){
        let freq = frequency[i];
        if(freq!=0){
            let str = map.get(freq)??"";
            str+= String.fromCharCode(i+97);
            map.set(freq,str);
        }
    }

    let len = -1, count = -1;

    for(let [freq,char] of map){
        if(char.length>len){
            len = char.length;
            count = freq;
        } else if(char.length===len && freq>count){
            count = freq;
        }
    }

    return map.get(count);

};