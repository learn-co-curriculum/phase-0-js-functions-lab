
function calculateTax(amount){
   return amount * 0.1;
}
console.log(calculateTax(100));

function convertToUpperCase(text){
    return text.toUpperCase();
}
console.log(convertToUpperCase("hello"));

function findMaximum(num1, num2){
    return Math.max(num1, num2);
}
console.log(findMaximum(5, 10));

function isPalindrome(word){
    const reversedWord = word.split('').reverse().join('');
    return word === reversedWord;
}
console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));

function calculateDiscountedPrice(originalPrice, discountPercentage){
    const discountAmount = (discountPercentage / 100) * originalPrice;
    const discountedPrice = originalPrice - discountAmount;
    return discountedPrice; 
}
console.log(calculateDiscountedPrice(100, 20));


// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };