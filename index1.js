let availableKeywords = [
    'afghanistan', 'albania', 'algeria', 'andorra', 'angola', 'antigua and barbuda', 'argentina', 'armenia', 'australia', 'austria',
    'azerbaijan', 'bahamas', 'bahrain', 'bangladesh', 'barbados', 'belarus', 'belgium', 'belize', 'benin', 'bhutan',
    'bolivia', 'bosnia and herzegovina', 'botswana', 'brazil', 'brunei', 'bulgaria', 'burkina faso', 'burundi', 'cabo verde',
    'cambodia', 'cameroon', 'canada', 'central african republic', 'chad', 'chile', 'china', 'colombia', 'comoros', 'congo',
    'costa rica', 'croatia', 'cuba', 'cyprus', 'czech republic', 'denmark', 'djibouti', 'dominica', 'dominican republic', 'ecuador',
    'egypt', 'el salvador', 'equatorial guinea', 'eritrea', 'estonia', 'eswatini', 'ethiopia', 'fiji', 'finland', 'france',
    'gabon', 'gambia', 'georgia', 'germany', 'ghana', 'greece', 'grenada', 'guatemala', 'guinea', 'guinea-bissau', 'guyana',
    'haiti', 'honduras', 'hungary', 'iceland', 'india', 'indonesia', 'iran', 'iraq', 'ireland', 'israel', 'italy',
    'jamaica', 'japan', 'jordan', 'kazakhstan', 'kenya', 'kiribati', 'korea north', 'korea south', 'kuwait', 'kyrgyzstan',
    'laos', 'latvia', 'lebanon', 'lesotho', 'liberia', 'libya', 'liechtenstein', 'lithuania', 'luxembourg', 'madagascar',
    'malawi', 'malaysia', 'maldives', 'mali', 'malta', 'marshall islands', 'mauritania', 'mauritius', 'mexico', 'micronesia',
    'moldova', 'monaco', 'mongolia', 'montenegro', 'morocco', 'mozambique', 'myanmar', 'namibia', 'nauru', 'nepal',
    'netherlands', 'new zealand', 'nicaragua', 'niger', 'nigeria', 'north macedonia', 'norway', 'oman', 'pakistan', 'palau',
    'panama', 'papua new guinea', 'paraguay', 'peru', 'philippines', 'poland', 'portugal', 'qatar', 'romania', 'russia',
    'rwanda', 'saint kitts and nevis', 'saint lucia', 'saint vincent and the grenadines', 'samoa', 'san marino', 'sao tome and principe',
    'saudi arabia', 'senegal', 'serbia', 'seychelles', 'sierra leone', 'singapore', 'slovakia', 'slovenia', 'solomon islands',
    'somalia', 'south africa', 'south sudan', 'spain', 'sri lanka', 'state of palestine', 'sudan', 'suriname', 'sweden',
    'switzerland', 'syria', 'taiwan', 'tajikistan', 'tanzania', 'thailand', 'timor-leste', 'togo', 'tokelau', 'tonga',
    'trinidad and tobago', 'tunisia', 'turkey', 'turkmenistan', 'tuvalu', 'uganda', 'ukraine', 'united arab emirates', 'united kingdom',
    'united states', 'uruguay', 'uzbekistan', 'vanuatu', 'vatican city', 'venezuela', 'vietnam', 'yemen', 'zambia', 'zimbabwe'
];


let resultsBox = document.querySelector(".resultsBox");
let inputBox = document.querySelector(".inputBox");
let questionBox = document.querySelector(".question");
let enterBtn = document.querySelector(".btn");

let text5 = document.createElement("p");
text5.textContent = "Travel with us";
text5.classList.add("travelwith");

let photo1 = document.createElement("img");
photo1.setAttribute("src", "DALL·E 2025-02-05 15.53.43 - A scenic view of a traveler standing on a mountain peak at sunrise, overlooking a breathtaking valley with a winding river and a .webp");
photo1.classList.add("photo1");

let photo2 = document.createElement("img");
 photo2.setAttribute("src", "DALL·E 2025-02-05 16.15.25 - A traveler walking along a scenic coastal road at sunset, with the ocean on one side and towering cliffs on the other. The travel.webp");
photo2.classList.add("photo2");

inputBox.onkeyup = function () {
    let result = [];
    let input = inputBox.value;
    questionBox.innerHTML = '';
    // console.log(input);

    if (input.length) {
        result = availableKeywords.filter((keyword) => {
            return keyword.toLowerCase().includes(input.toLowerCase());
        });
        console.log(result);
    }
    display(result);

    if (!result.length) {
        resultsBox.innerHTML = '';
    }
}

function display(result) {
    let content = result.map((list) => {
        return "<li onclick = selectInput(this)>" + list + "</li>";
    });

    resultsBox.innerHTML = "<ul>" + content.join('') + "</ul>";
};

function selectInput(list) {
    inputBox.value = list.innerHTML;
    resultsBox.innerHTML = '';
};


enterBtn.addEventListener("click", () => {

    questionBox.innerHTML = '';
    let input = inputBox.value;

    let text1 = document.createElement("p");
    text1.textContent = "Something went wrong !";
    text1.setAttribute("class", "redtext");
    let text2 = document.createElement("p");
    text2.textContent = "Invalid Country. Try Again";
    text2.setAttribute("class", "redtext1");

    let text3 = document.createElement("p");
    text3.textContent = "Excellent Choice";
    text3.classList.add("greentext");
    let text4 = document.createElement("p");
    text4.textContent = "Are you sure that you want to visit";
    text4.classList.add("greytext");
    let countryname = document.createElement("p");
    countryname.innerHTML = inputBox.value ;
    countryname.classList.add("bluetext");

    let Ybtn = document.createElement("button");
    Ybtn.classList.add("yesbtn");
    Ybtn.innerHTML = "<a class = 'a0' href='index2.html'>Yes</a>";
    
    let Nbtn = document.createElement("button");
    Nbtn.classList.add("nobtn");
    Nbtn.innerHTML = "No";


    if (availableKeywords.includes(input)) {
        resultsBox.innerHTML = '';
        inputBox.value = '';

        questionBox.appendChild(text3);
        questionBox.appendChild(text4);
        questionBox.appendChild(countryname);
        questionBox.appendChild(Ybtn);
        questionBox.appendChild(Nbtn);

        console.log(input);
        localStorage.setItem("country", input)

    
    } else {
        questionBox.appendChild(text1);
        questionBox.appendChild(text2);
        resultsBox.innerHTML = '';
        inputBox.value = '';


    }

    Nbtn.addEventListener("click", () => {
        questionBox.innerHTML = '';

        questionBox.appendChild(text5);
        questionBox.appendChild(photo1);
        questionBox.appendChild(photo2);
    });
});









