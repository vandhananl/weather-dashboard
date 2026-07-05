const apiKey = "a7e29bcc77be3f8a9cfb67c2cd1f087c";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");

searchBtn.addEventListener("click", function(){

    const city = cityInput.value;

    if(city==""){
        alert("Enter city name");
        return;
    }

    getWeather(city);

});

async function getWeather(city){

    weatherCard.innerHTML="Loading...";

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if(data.cod!="200"){

            weatherCard.innerHTML=data.message;

            return;

        }

        weatherCard.innerHTML=`

        <h2>${data.name}</h2>

        <h3>${data.main.temp} °C</h3>

        <p><b>Humidity:</b> ${data.main.humidity}%</p>

        <p><b>Wind Speed:</b> ${data.wind.speed} m/s</p>

        <p><b>Weather:</b> ${data.weather[0].description}</p>

        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

        `;

    }

    catch(error){

        weatherCard.innerHTML="Something went wrong.";

    }

}