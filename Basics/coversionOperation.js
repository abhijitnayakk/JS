// ************************************** DATATYPE CONVERSION *******************************************************

let score = "Abhijit"

console.log("typeOf 1 : ",typeof score); // string
console.log("typeOf 2 : ",typeof(score)); // string

let valueInNumber = Number(score)
console.log("valueInNumber: ",valueInNumber); // NaN
console.log("typeOf valueInNumer : ",typeof valueInNumber); // Number

// "33" => 33
// "33abc" => NaN
//  true => 1; false => 0

let isLoggedIn = "Abhijit"

let booleanIsLoggedIn = Boolean(isLoggedIn)
 console.log("booleanIsLoggedIn: ", booleanIsLoggedIn); // true

 // 1 => true; 0 => false
// "" => false ==> empty string is false
// "Abhijit" => true ==> !empty string is true

let someNumber = 33

let stringNumber = String(someNumber)
console.log("stringNumber: ", stringNumber); //33
console.log("typeOf stringNumber : ",typeof stringNumber); // string
