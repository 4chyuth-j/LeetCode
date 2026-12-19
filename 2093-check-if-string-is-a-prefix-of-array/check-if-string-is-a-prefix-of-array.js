/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let str = "";
    
    for(let word of words){
        str+=word;
        if(s.length>=str.length){
            if(s==str){
                return true;
            }
        } else {
            break;
        }
    }

    return false;
};