function test(){
    console.log("Test")
}

test()

function test2(funName = "sam"){
        console.log(funName)

}

test2("test2")

const user = {
    name : "testUser",
    id : "testUserID1"
}

function objTest(anyObj){
    console.log(`${anyObj.name} is the name and ${anyObj.id} is the id`)
}

objTest(user)

function calculateCartPrice(val1, val2, ...num1){
    return num1
}

// console.log(calculateCartPrice(200, 400, 500, 2000))