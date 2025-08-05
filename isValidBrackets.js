function isValidBrackets(s) {

    const stack = [];
    const pairs = {'(':')', '[':']', '{':'}'};

    for (let char of s) {
        if (pairs[char]) {

            stack.push(char);
        } else {
            if( char !== pairs[stack.pop()])
                return false;
        }
    }
    return stack.length === 0;
    
}
console.log(isValidBrackets("({[]})"));
