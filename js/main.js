const btn = document.querySelector(".meniu-btn");
const nav = document.querySelector(".nav");

btn.addEventListener("click", ()=>{
    nav.classList.toggle("meniu-open");
});