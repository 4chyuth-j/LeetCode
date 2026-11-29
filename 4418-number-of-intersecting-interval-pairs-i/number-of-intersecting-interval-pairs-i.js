/**
 * @param {number[][]} intervals
 * @return {number}
 */
var countIntersectingIntervals = function(intervals) {
    let count = 0;
    for(let i=0; i<intervals.length; i++){
        const [start,end] = intervals[i];
        for(let j=i+1; j<intervals.length; j++){
            const observe = intervals[j]
            if((observe[0]>=start && observe[0]<=end) || (observe[1]>=start && observe[1]<=end) || (start>=observe[0] && start<=observe[1]) || (end>=observe[0] && end<=observe[1])) count++; 
        }
    }

    return count;
};