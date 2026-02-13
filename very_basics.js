function addition(num1, num2) {
    let result;
    result = num1 + num2;
    return result;
}

function subtraction(num1, num2) {
    let result = num1 - num2;
    return result;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function division(num1, num2) {
    return num1/num2;
}



let calc = addition(10, -9);
console.log(calc);

calc= division(10, 2);
 console.log(calc);
 
calc = subtraction(10, 5);
console.log(calc);

calc = multiply(3, 5);
console.log(calc);
