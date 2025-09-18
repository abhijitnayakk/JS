// ************************************** OPERATIONS *******************************************************
let value = 3
let negValue = -value
console.log("negValue: ", negValue); // -3

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

let str1 = "hello"
let str2 = " hitesh"

let str3 = str1 + str2
console.log("str3: ", str3);

// console.log("1" + 2); 12
// console.log(1 + "2"); 12
// console.log("1" + 2 + 2); 122
// console.log(1 + 2 + "2"); 32 because left to right

// console.log( (3 + 4) * 5 % 3);

console.log(+true); // The unary plus (+) operator tries to convert its operand into a number.
console.log(+""); // Number("") → 0
// Here + has only one operand → unary operator.
// Unary plus always tries to convert the operand into a number (same as Number(...)).
// +true → 1
// +"" → 0
// +"123" → 123
// +"abc" → NaN

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
++gameCounter;
console.log(gameCounter);

// link to study
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion