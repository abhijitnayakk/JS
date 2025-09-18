// arrays are dynamic in JS
const arr = ["abhi", "ketan", "haq"]
const newArr1 = new Array("ab", "ket", "haq")

// Array Methods

// arr.push("sarthak") // add to end of array
// console.log(arr.pop()) // removes from end of the array

// arr.unshift(9) // add to 1st index
// arr.shift() // removes from 1st index

// includes and indexOf

// console.log(arr.includes("abhi")) // returns boolean
// console.log(arr.indexOf("abhi")) // retrurns index
// console.log(arr)


// join()

const myArr = [1, 2, 3, 4];

// const newArr = myArr.join();
// console.log(newArr);       // "1,2,3,4"  (string)
// console.log(typeof newArr); // "string"

// console.log(myArr.join(" - ")); // "apple - banana - cherry"
// console.log(myArr.join(""));    // "applebananacherry"
// console.log(myArr.join(" | ")); // "apple | banana | cherry"
console.log("A ", myArr);

// const myn1 = myArr.slice(1, 3) // 1->2 ,3 not included

// console.log(myn1);
// console.log("B ", myArr);


// const myn2 = myArr.splice(1, 3) // 1 ->3 ,3 included, modifies the original array
console.log("C ", myArr);
console.log(myn2);