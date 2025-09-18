// classic promise
const promiseOne = new Promise( (resolve, reject) => {
    setTimeout( () => {
        console.log("Done Promise One")
        resolve()
    })
})

promiseOne.then( () => {
    console.log("Promise One Successful")
})

// without creating a variable of promise
new Promise( (resolve, reject) => {
    setTimeout( () => {
        console.log("Done Promise Two")
        resolve()
    }, 0)
})
.then( () => {
    console.log("Promise Two Successful")
})

// sending parameters in resolve
new Promise( (resolve, reject) => {
    setTimeout( () => {
        console.log("Done Promise Three")
        resolve( {user : "Abhijit", pwd : 123} )
    }, 0)
})
.then((user) => {
    console.log(user.pwd)
})

// sending reject

new Promise( (resolve, reject) => {
    let error = false
    console.log("Entered The Palace")
    if(error){
        reject("there is some error")
    }
    else{
        resolve("You LoggedIn")
    }
})
.then( (msg) => {
    console.log(msg)
})
.catch( (msg) => {
    console.log(msg)
})
.finally( () => {
    console.log("Kuch toh lafda hua re Bhaijaan")
})

// Async Await

const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});
async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch reading aap b kro.

// int ques
//  if you get error code 404 will you get in resolve or reject
// ans is resolve, youll get in reject only if agar thiu vo kr hee nahi paya hai 