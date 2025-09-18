const coding = ["js", "ruby", "java", "python", "cpp"]

coding.forEach( function (item){
    // console.log(item)
})

coding.forEach( (item) => {
    // console.log(item)
})


const printItem = (item) => {
    // console.log(item, "printItem")
}

coding.forEach( printItem )

// coding.forEach( (item, index, arr)=> {
//     console.log(item, index, arr);
// } )

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]

myCoding.forEach( (item) => {
    console.log(item.languageFileName)
})