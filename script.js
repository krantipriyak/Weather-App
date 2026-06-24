async function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Enter city name!");
        return;
    }

    let apiKey = "6506f33dcbde68562a5ae4b8a883eaa6"; 

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod === "404") {
            document.getElementById("weatherResult").innerHTML = "City not found ❌";
            return;
        }

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}</h3>
            <p>🌡 Temp: ${data.main.temp}°C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌤 Condition: ${data.weather[0].main}</p>
        `;
    } catch (error) {
        document.getElementById("weatherResult").innerHTML = "Error fetching data ❌";
    }
}