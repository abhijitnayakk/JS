
const div = document.querySelector('#clock')

setInterval(() =>{
    const time = new Date()
    div.innerHTML = time.toLocaleString()
}, 1000)
