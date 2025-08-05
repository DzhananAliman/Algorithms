function longestUniqueSubstring(str) {

    let seen = {};
    let start = 0, maxLen = 0;

    for (let i = 0; i < str.length; i++) {

        if (seen[str[i]] >= start) {
            start = seen[str[i]] + 1;
        }
        seen[str[i]] = i;
        maxLen = Math.max(maxLen, i - start + 1);
    }
    return maxLen;

    
}
console.log(longestUniqueSubstring("abcabcbb"));
