let Fname = document.querySelector(".name");
let gmail = document.querySelector(".gmail");
let phone = document.querySelector(".phone");
let nation = document.querySelector(".nation");
let destination = document.querySelector(".destination");
let dates = document.querySelector(".dates");
let number = document.querySelector(".number");
let children = document.querySelector(".children");
let mode = document.querySelector(".mode");


let nameValue = localStorage.getItem("name");
let gmailValue = localStorage.getItem("email");
let phoneValue = localStorage.getItem("phone");
let nationValue = localStorage.getItem("nation");
let destinationValue = localStorage.getItem("destination");
let countryValue = localStorage.getItem("country");
let peopleValue = localStorage.getItem("people");
let childrenValue = localStorage.getItem("children");
let dateoneValue = localStorage.getItem("dateone");
let datetwoValue = localStorage.getItem("datetwo");

window.onload = function(){
    Fname.innerHTML = `<span>Full Name :</span> ${nameValue}`;
    gmail.innerHTML = `<span>Email Address :</span> ${gmailValue}`;
    phone.innerHTML = `<span>Phone Number :</span> ${phoneValue}`;
    nation.innerHTML = `<span>Nationality :</span> ${nationValue}`;
    destination.innerHTML = `<span>Destination :</span> ${destinationValue}, ${countryValue}`;
    number.innerHTML = `<span>Number of people :</span> ${peopleValue}`;
    children.innerHTML = `<span>Number of children :</span> ${childrenValue}`;
    dates.innerHTML = `<span>Travel dates :</span> ${dateoneValue} to ${datetwoValue}`;
}
