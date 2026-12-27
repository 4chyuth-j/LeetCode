/**
 * @param {number} timer
 * @return {string}
 */
var trafficSignal = function(timer) {
    let res = "Invalid";

    if(timer===0){
        res = "Green";
    } else if(timer===30){
        res = "Orange";
    } else if(30<timer && timer<=90){
        res = "Red";
    }

    return res;
};