function toggleMenu(){

document
.getElementById("navLinks")
.classList.toggle("active");

}

function scrollPrayer(){

document
.getElementById("prayer")
.scrollIntoView({
behavior:"smooth"
});

}

function updateClock(){

const now = new Date();

let h =
String(now.getHours())
.padStart(2,"0");

let m =
String(now.getMinutes())
.padStart(2,"0");

let s =
String(now.getSeconds())
.padStart(2,"0");

document
.getElementById("clock")
.innerHTML =
`${h}:${m}:${s}`;

}

setInterval(updateClock,1000);

updateClock();

function changeCity(){

const city =
document
.getElementById("city")
.value;

console.log(city);

}

console.log("Islamic Hub Loaded");