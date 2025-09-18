// **************************************On ARRAY********************************************************
const arr = [1, 2, 3, 4, 5]

for(const item of arr){
    // console.log(item)
}

// **************************************On STRING********************************************************

const greeting = "Good Morning"

for(const greet of greeting){
    // console.log(greet)
}

// **************************************On MAP********************************************************

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for(const [key, value] of map){
    // console.log(`Key : ${key}, Value : ${value}`)
}


// doesnt work on objects
const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

for (const key of myObject) {
    console.log(key);
    
}