const palindromeCheck = str => {
    const reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
}
console.log(palindromeCheck("hello"));