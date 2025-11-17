let destinationValue = localStorage.getItem("destination")
console.log(destinationValue);


let apiKey = "5bf630aa3eb374a45bd51f1dd6d91425";
let apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

let weatherImg = document.querySelector(".weatherImg")

async function checkWeather(city) {
    let response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".place").innerHTML = data.name;
    document.querySelector(".temperature").innerHTML =  Math.round(data.main.temp) + "°c";
    document.querySelector(".humidityresult").innerHTML = data.main.humidity + "%";
    document.querySelector(".windSpeedresult").innerHTML = data.wind.speed + "km/h";

    if (data.weather[0].main == "Clouds"){
        weatherImg.src = "clouds.png";
    }else if (data.weather[0].main = "Clear"){
        weatherImg.src = "clear.png";
    }else if (data.weather[0].main = "Rain"){
        weatherImg.src = "rain.png";
    }else if (data.weather[0].main = "Drizzle"){
        weatherImg.src = "drizzle.png";
    }else if (data.weather[0].main = "Mist"){
        weatherImg.src = "mist.png";
    }else if (data.weather[0].main = "Snow"){
        weatherImg.src = "snow.png";
    }

}

window.onload = function() {
    checkWeather(destinationValue);
};




