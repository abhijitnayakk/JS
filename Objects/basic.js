const mySym = Symbol("key1")

const JsUser = {
    name: "Hitesh",
    "full name": "Hitesh B Choudhary",
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser.full name"])
// console.log(JsUser["fullname"])
// console.log(JsUser[mySym])
// console.log(JsUser.lastLoginDays)

// JsUser.email = "abhijit@google.com"
// console.log(JsUser["email"])

// Object.freeze(JsUser)  // after this even if you change the values it doesent reflect ,  means
                          // no more changes can be made
// JsUser.email = "abhijit@gmail.com"
// console.log(JsUser["email"])

JsUser.greeting = function(){
    console.log(`Hi ${this.name}, have a great day`)
}

console.log(typeof JsUser.greeting());
