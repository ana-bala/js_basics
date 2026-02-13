function positiveOrNegative(number) {
    if (number > 0) {
        return "Positive";
    } 
     if (number < 0) {
        return "Negative";
    } 
    else {
        return "Zero";
    }
}

console.log(positiveOrNegative(10));
console.log(positiveOrNegative(-5));
console.log(positiveOrNegative(0));