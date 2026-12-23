/**
 * @param {number} n
 * @return {boolean}
 */
var threeFibonacciSum = function(n) {
    let fib = [0,1,1];
    let sum = 2;

    while(sum<=n){
        if(sum==n) return true;
        const newElem = fib[1]+fib[2];
        sum-=fib[0];
        sum+=newElem;
        fib.shift();
        fib.push(newElem);
    }   

    return false;
};