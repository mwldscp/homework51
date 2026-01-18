function buildStairs(n){
    if(n <= 0) return "";
    
    let step = "";
    for(let i = 0; i < n; i++){
        step += "#"
    };
    const previousStep = buildStairs(n - 1);
    if(previousStep !== ""){
        return previousStep + "\n" + step
    }else{
        return step
    };
};
console.log(buildStairs(3));


function eatArray(arr){
    if(arr.length <= 1) return arr;

    const result = [];
    result.push(arr.at(-1));
    return result.concat(eatArray(arr.slice(0, -1)))
};

console.log(eatArray([1, 2, 3, 4]));