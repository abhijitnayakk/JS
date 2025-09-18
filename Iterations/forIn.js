const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

//  return key
for(const key in myObject){
    // console.log(`key: ${key} , value : ${myObject[key]}`)
}

// returns indexes, use that index to find value
const programming = ["js", "rb", "py", "java", "cpp"]

for(const index in programming){
    // console.log(`index: ${index} , value : ${programming[index]}`)
}

// map not iterable 
const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const key in map) {
    console.log(key);
}