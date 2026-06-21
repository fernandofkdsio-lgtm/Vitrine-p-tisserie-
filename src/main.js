import './style.css'

let span = document.querySelector('.myspan')
let ul = document.querySelector('ul')
span.addEventListener("click",()=>{
    ul.classList.toggle('hidden')
})