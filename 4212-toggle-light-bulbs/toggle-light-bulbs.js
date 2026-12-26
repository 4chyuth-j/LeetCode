/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const toggled = new Array(101).fill(false);

    for(let bulb of bulbs){
        toggled[bulb]= !toggled[bulb];
    }
    let result = [];
    
    for(let i=0; i<toggled.length; i++){
        if(toggled[i]) result.push(i);
    }

    return result;
};