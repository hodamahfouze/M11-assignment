//STEP 1
/* function alphabet_order(str) {
    let sortedString = str.split('').sort().join('');
    return sortedString;
}
console.log(alphabet_order("webmaster")); */


//STEP 2
/* function uppercaseFirstLetter(str) {
    let words = str.split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}
console.log(uppercaseFirstLetter("the quick brown fox")); */


//STEP 3
/* function countVowels(str) {
    let vowels = "aeiouAEIOU";
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}
console.log(countVowels("The quick brown fox")); */


//STEP 4
/* function generateRandomId(length) {
    let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';

    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}
console.log(generateRandomId(8)); */


//STEP 5
/* function longestCountryName(countries) {
    let longestName = "";   
    for (let i = 0; i < countries.length; i++) {
        if (countries[i].length > longestName.length) {
            longestName = countries[i];
        }
    }
    return longestName;
}
console.log(longestCountryName(["Australia", "Germany", "United States of America"])); */