function groupAnagrams(words) {

    const map = {};

    for (let word of words) {

        let sorted = word.split('').sort().join('');

        if (!map[sorted]) map[sorted] = [];
    }
    return Object.values(map);
    
}
console.log(groupAnagrams(["listen", "silent", "enlist", "hello"]));
