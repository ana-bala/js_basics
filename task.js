function positiveOrnegetive(number) {
    let remainder = number ;
    let result;
    
    if (remainder == 0) {
        result = 'even';
    } else {
        result = 'odd';
    }

    return result;
}

console.log(evenOrOdd(21));

