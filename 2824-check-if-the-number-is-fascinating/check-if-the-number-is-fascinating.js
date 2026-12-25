/**
 * @param {number} n
 * @return {boolean}
 */
var isFascinating = function(n) {
    let num;
    const set = new Set();
    let i = 3;
    while(i>0){
        num = i*n;
        if(num>999) return false;
        while(num>0){
            let dig = num%10;
            if(dig===0) return false;
            set.add(dig);
            num = Math.floor(num/10);
        }
        i--;
    }

    return set.size===9
};