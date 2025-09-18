// ************************************** STRINGS *******************************************************

let name = "Abhijit"
let repoCount = 50

// backtick
console.log(`My name is ${name} and my repo count is ${repoCount}`);


// length, charAt(), indexOf()
const gameName = new String('hitesh-hc-com')

console.log("gameName[0]: ", gameName[0]) // h
console.log("gameName length: ", gameName.length) // 13
console.log("gameName charAt(2): ", gameName.charAt(2)) // t
console.log("gameName.indexOf('t'): ", gameName.indexOf('t')) // 2

// const newString = gameName.substring(0, 4)
// console.log(newString); hite

// const anotherString = gameName.slice(-8, 4)
// console.log(anotherString);

// trim(), trimStart(), trimLeft(), trimEnd(), trimRight()
const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim()); // removes spaces from start and end


// replace(), includes(), split()
const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))
console.log(url.includes('sundar')) // returns boolean
console.log(gameName.split('-')); // splits into an array


