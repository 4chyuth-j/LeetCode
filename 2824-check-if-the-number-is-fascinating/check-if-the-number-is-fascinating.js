/**
 * @param {number} n
 * @return {boolean}
 */
var isFascinating = function(n) {
    let str = `${n}${2*n}${3*n}`;

    return str.length===9 && !str.includes(0) && new Set(str).size===9;
};