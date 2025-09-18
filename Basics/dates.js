// new Date return a object
// {* Date.now() return milli seconds

// Measure how long a task takes
// const start = Date.now();

// for (let i = 0; i < 1e6; i++) {} // some work

// const end = Date.now();
// console.log(`Task took ${end - start} ms`); *}

let myDate = new Date();

// console.log(myDate) // output: 2025-09-05T08:42:06.829Z this is very complicated
// console.log(myDate.toString()) // Fri Sep 05 2025 14:15:22 GMT+0530 (India Standard Time)
// console.log(myDate.toDateString()); // Fri Sep 05 2025
// console.log(myDate.toLocaleString()); // 9/5/2025, 2:16:33 PM
// console.log(typeof myDate); // object

// let myCreatedDate = new Date(2023, 0, 23)
// console.log(myCreatedDate.toString()) // Mon Jan 23 2023 00:00:00 GMT+0530 (India Standard Time)

// let myCreatedDate = new Date(2023, 0, 23, 5, 3) // year, month, date, hrs, mins, .....
// console.log(myCreatedDate.toString())

// let myCreatedDate = new Date("2023-01-14")
// console.log(myCreatedDate.toString())

// let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toString())

// console.log(myCreatedDate.toLocaleString());

// let myTimeStamp = Date.now() 

console.log(myTimeStamp); // output in milliseconds
console.log(myDate.getTime());
// console.log(Math.floor(Date.now()/1000)); //to seconds

// let newDate = new Date()
// console.log(newDate);
// console.log(newDate.getMonth() + 1);
// console.log(newDate.getDay());

