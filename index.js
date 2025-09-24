let button=document.getElementById("buttonShow");
let button2=document.getElementById("buttonShow2");
let button3=document.getElementById("buttonShow3");

let button4=document.getElementById("buttonShow4");
let button5=document.getElementById("buttonShow5");
let button6=document.getElementById("buttonShow6");

button.addEventListener("click",Add);
function Add(params) {
    let show=document.getElementById("section1");
    show.classList.toggle('hidden');
}

button2.addEventListener("click",Add2);
function Add2(params) {
    let show=document.getElementById("section2");
    show.classList.toggle('hidden');
}

button3.addEventListener("click",Add3);
function Add3(params) {
    let show=document.getElementById("section3");
    show.classList.toggle('hidden');
}

button4.addEventListener("click",Add4);
function Add4(params) {
    let show=document.getElementById("section4");
    show.classList.toggle('hidden');
}

button5.addEventListener("click",Add5);
function Add5(params) {
    let show=document.getElementById("section5");
    show.classList.toggle('hidden');
}

button6.addEventListener("click",Add6);
function Add6(params) {
    let show=document.getElementById("section6");
    show.classList.toggle('hidden');
}



