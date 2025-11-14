const apiKey = "1a558baf2f8b040b163d57514d1ca708";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityNameEl = document.getElementById("cityName");
const descriptionEl = document.getElementById("description");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const weatherCard = document.getElementById("weatherCard");
const forecastLink = document.getElementById("forecastLink");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if(city === "") {
        alert("Please enter a city name");
        return;
    }
    fetchWeather(city);
});

function fetchWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
        if(data.cod !== 200) {
            alert("City not found");
            return;
        }
        cityNameEl.textContent = data.name + ", " + data.sys.country;
        descriptionEl.textContent = data.weather[0].description;
        tempEl.textContent = data.main.temp + " °C";
        humidityEl.textContent = "Humidity: " + data.main.humidity + "%";
        windEl.textContent = "Wind: " + data.wind.speed + " m/s";
        weatherCard.style.display = "block";

        
        localStorage.setItem("lastCity", data.name);
        forecastLink.href = "forecast.html";
    })
    .catch(err => {
        alert("Error fetching weather");
    });
}