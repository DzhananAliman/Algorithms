function mostFrequent(arr) {

    const map = {};
    let maxCount = 0;
    let maxElement;

    for (let el of arr) {

        map[el] = (map[el] || 0) + 1;

        if ( map[el] > maxCount) {
            maxCount = map[el];
            maxElement = el;
        }
    }
    return maxElement;
    
}
console.log(mostFrequent([2,3,2,4,2]));
