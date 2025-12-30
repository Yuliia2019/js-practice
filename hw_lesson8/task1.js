const numbers = [2, -5, 0, 7, -3, 0, 10, -8];
positiveCount = 0;
negativeCount = 0;
zeroCount = 0;


for (let i =0; i  < numbers.length; i++) {
    if (numbers[i] > 0) {
        positiveCount++;
    } else if (numbers[i] < 0) {
        negativeCount++;
    } else {
        zeroCount++;
    }   
}
console.log("Positive numbers count:", positiveCount);
console.log("Negative numbers count:", negativeCount);
console.log("Zeroes count:", zeroCount);      