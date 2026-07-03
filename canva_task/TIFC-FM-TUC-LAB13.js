// const first = document.getElementById("red")
// if(first){
//     first.textContent("GoodBye")
// }

// const second = document.querySelector(".blue")
// if(second){
//     second.style.color = "orange" 
// }

// const clickableHeader = document.createElement('h2');
// clickableHeader.textContent = "Click me";
// clickableHeader.style.cursor = 'pointer'

// clickableHeader.addEventListener('click', function() {
//   clickableHeader.style.color = 'brown';
// });

const first = document.getElementById("red")
first.textContent = "GoodBye";

const second = document.querySelector('h1')
second.style.color = "orange";

const third = document.querySelector("h1")

third.addEventListener('click',function(){
    third.style.color = "brown";
})
