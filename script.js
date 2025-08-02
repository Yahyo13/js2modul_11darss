let div = document.querySelector('.box')
let gif = document.querySelector('.gif')

    gif.style.display = 'block'

fetch('https://randomuser.me/api/?results=100')
.then((res)=>res.json())
.then((data)=>{
    data.results.map((item)=>{
        div.innerHTML+=`
        <div>
        <img src='${item.picture.medium}' alt=""/><br>
        <b>${item.email}</b><br>
        <p>${item.name.first}</p>
        </div>
        `
    })
    gif.style.display = 'none'
})