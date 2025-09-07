const btn1=document.getElementById('btn');
btn1.addEventListener('click', ()=>{
    alert("Order Receive");
});

let index=0;
const slides=document.querySelectorAll(".slides img");
const prev=document.querySelector(".prev");
const next=document.querySelector(".next");

function showSlide(i){
    slides.forEach((img)=>
    img.classList.remove("active"));
    slides[i].classList.add("active");
}
next.addEventListener('click', ()=>{
    index=(index+1) % slides.length;
    showSlide(index);
});
prev.addEventListener('click', ()=>{
    index=(index-1 + slides.length) % slides.length;
    showSlide(index);
});
showSlide(index);
