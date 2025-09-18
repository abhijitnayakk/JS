// const user = {
//   name: "Hitesh",
//   age: 25
// };

// const id = Symbol("abc");
// user[id] = 101;

// console.log(user);        // { name: 'Hitesh', age: 25, [Symbol(id)]: 101 }
// console.log(user.abc);     // undefined (normal "id" doesn’t exist)
// console.log(user[id]);    // 101 ✅

// ************************************************************************************************************************

// const password = Symbol("password");
// const account = {
//   username: "abc",
//   [password]: "secret123"
// };

// console.log(account.password);      // undefined
// console.log(account[password]);     // "secret123"

// ************************************************************************************************************
const balance = Symbol("write your description here");

const account = {
  name: "Savings",
  [balance]: 5000
};

for (let key in account) {
  console.log(key); // only "name", balance is hidden
}

console.log(account[balance]); // 5000 (accessible if you know the symbol)
