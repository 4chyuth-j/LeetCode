/**
 * @param {number[]} rain
 * @return {string[]}
 */
var assignUmbrella = function(rain) {
    let acount = 0,bcount=0;
    const answer = [];
    const n = rain.length;

    for(let i=0; i<n; i++){
        if(i<n-1 && rain[i]==1 && rain[i+1]==1){
            if(bcount<acount){
                answer.push("Bob");
                bcount++;
            } else {
                answer.push("Alice");
                acount++;
            }
        } else if (rain[i]==1){
            answer.push("Bob");
            bcount++;
        } else {
            answer.push("None")
        }
    }

    return answer;

};