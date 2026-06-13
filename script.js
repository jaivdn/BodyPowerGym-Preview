function calculateBMI(){

let height =
document.getElementById("height").value / 100;

let weight =
document.getElementById("weight").value;

let bmi =
weight / (height * height);

document.getElementById("result").innerHTML =
"Your BMI : " + bmi.toFixed(1);

}

window.addEventListener("scroll", () => {

const header =
document.querySelector("header");

header.style.background =
window.scrollY > 50
? "#000"
: "rgba(0,0,0,.8)";

});

// Click Animation for all buttons and links

document.querySelectorAll(
'button, .btn, nav a, .whatsapp'
).forEach(item => {

item.addEventListener('click', () => {

item.classList.add('click-effect');

setTimeout(() => {
item.classList.remove('click-effect');
},300);

});

});