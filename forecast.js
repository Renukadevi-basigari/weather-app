const apiKey = "1a558baf2f8b040b163d57514d1ca708";
const forecastContainer = document.getElementById("forecastContainer");

const city = localStorage.getItem("lastCity");
if(!city) {
    alert("No city selected");
    window.location.href = "index.html";
}

fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`)
.then(res => res.json())
.then(data => {
    const dailyData = {};

   
    data.list.forEach(item => {
        const date = item.dt_txt.split(" ")[0];
        if(!dailyData[date]) {
            dailyData[date] = [];
        }
        dailyData[date].push(item);
    });

    let count = 0;
    for(const date in dailyData) {
        if(count >= 5) break; // Only 5 days
        const dayData = dailyData[date];
        const tempMin = Math.min(...dayData.map(d => d.main.temp_min));
        const tempMax = Math.max(...dayData.map(d => d.main.temp_max));
        const description = dayData[0].weather[0].description;

        const div = document.createElement("div");
        div.className = "forecast-day";
        div.innerHTML = `
            <p>${date.split("-")[2]}/${date.split("-")[1]}</p>
            <img src="weather.png" class="weather-icon" alt="Weather">
            <p>${Math.round(tempMin)}°C / ${Math.round(tempMax)}°C</p>
            <p>${description}</p>
        `;
        forecastContainer.appendChild(div);
        count++;
    }
})
.catch(err => {
    alert("Error fetching forecast");
});