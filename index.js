
let uparrow1 = document.querySelector(".uparrow");
let top1 = document.querySelector(".top");
let slide1 = document.querySelector(".slide");
let downarrow1 = document.querySelector(".downarrow");
let menuicon1 = document.querySelector(".menuicon");
let slidingMenu1 = document.querySelector(".slidingMenu");
let crossicon1 = document.querySelector(".crossicon");


uparrow1.addEventListener("click", () => {
    top1.classList.remove("hide");
    uparrow1.classList.remove("hide");
    slide1.style.marginTop = "1vh";
    slidingMenu1.classList.add("hides");
});

downarrow1.addEventListener("click", () => {
    top1.classList.add("hide");
    uparrow1.classList.add("hide");
    slide1.style.marginTop = "8vh";
    slidingMenu1.classList.add("hides");
});

menuicon1.addEventListener("click", () => {
    slidingMenu1.classList.remove("hides");
});

crossicon1.addEventListener("click", () => {
    slidingMenu1.classList.add("hides");
});
