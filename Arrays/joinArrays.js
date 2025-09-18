const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros) // [ 'thor', 'Ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
//  if you push a array using push() it inserts the entire array in the next index
// console.log(marvel_heros[3][1]) //way to access when array inside array

// So, we have 2 options to join two arrays 
// 1. arr1.concat(arr2)
// 2. spreadOperator [...arr1, ...arr2]

//  ---> concat
// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros);

// ---> SPREAD OPERATOR
// console.log([...dc_heros, ...marvel_heros])
// const all_new_heros = [...marvel_heros, ...dc_heros]
// console.log(all_new_heros);

// console.log(Array.isArray("Hitesh")) // checks whether it is a array false
// console.log(Array.from("Hitesh")) // [ 'H', 'i', 't', 'e', 's', 'h' ] Array.from converts any iterable (like a string) into an array of its elements.
// console.log(Array.from({name: "hitesh"})) 

// Access arrays inside arrays
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);