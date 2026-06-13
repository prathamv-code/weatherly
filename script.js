const cityElement = document.getElementById("city");
const tempElement = document.getElementById("temp");
const conditionElement = document.getElementById("condition");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

async function getWeather() {

    const cityName = document
        .getElementById("cityInput")
        .value
        .trim();

    if (!cityName) {
        alert("Please enter a city name");
        return;
    }

    showLoading();

    try {

        // ==========================
        // STEP 1 - GET LAT/LON
        // ==========================

        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`;

        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {

            cityElement.innerText = "City not found";
            tempElement.innerText = "";
            conditionElement.innerText = "";
            humidityElement.innerText = "";
            windElement.innerText = "";
            weatherIcon.innerHTML = "❌";

            return;
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // ==========================
        // STEP 2 - GET WEATHER
        // ==========================

        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const weather = weatherData.current;

        const weatherDescription =
            getWeatherDescription(weather.weather_code);

        // ==========================
        // UPDATE UI
        // ==========================

        cityElement.innerText =
            `${location.name}, ${location.country}`;

        tempElement.innerText =
            `${weather.temperature_2m}°C`;

        conditionElement.innerText =
            weatherDescription;

        humidityElement.innerText =
            `${weather.relative_humidity_2m}% Humidity`;

        windElement.innerText =
            `${weather.wind_speed_10m} km/h Wind`;

        updateWeatherIcon(weatherDescription);

        updateBackground(weatherDescription);

    }
    catch (error) {

        console.error(error);

        cityElement.innerText =
            "Unable to fetch weather";

        tempElement.innerText = "";
        conditionElement.innerText = "";
        humidityElement.innerText = "";
        windElement.innerText = "";

        weatherIcon.innerHTML = "⚠️";
    }
}

function showLoading() {

    cityElement.innerText = "Loading...";
    tempElement.innerText = "--";
    conditionElement.innerText = "";
    humidityElement.innerText = "";
    windElement.innerText = "";

    weatherIcon.innerHTML = "⏳";
}

function updateWeatherIcon(weather) {

    if (weather.includes("Clear")) {

        weatherIcon.innerHTML = "☀️";
    }

    else if (
        weather.includes("Cloud") ||
        weather.includes("Overcast")
    ) {

        weatherIcon.innerHTML = "☁️";
    }

    else if (
        weather.includes("Rain") ||
        weather.includes("Drizzle")
    ) {

        weatherIcon.innerHTML = "🌧️";
    }

    else if (
        weather.includes("Thunder")
    ) {

        weatherIcon.innerHTML = "⛈️";
    }

    else if (
        weather.includes("Snow")
    ) {

        weatherIcon.innerHTML = "❄️";
    }

    else if (
        weather.includes("Fog")
    ) {

        weatherIcon.innerHTML = "🌫️";
    }

    else {

        weatherIcon.innerHTML = "🌤️";
    }
}

function updateBackground(weather) {

    const body = document.body;

    if (weather.includes("Clear")) {

        body.style.background =
            "linear-gradient(135deg,#ffb347,#ffcc33)";
    }

    else if (
        weather.includes("Cloud") ||
        weather.includes("Overcast")
    ) {

        body.style.background =
            "linear-gradient(135deg,#757f9a,#d7dde8)";
    }

    else if (
        weather.includes("Rain") ||
        weather.includes("Drizzle")
    ) {

        body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";
    }

    else if (
        weather.includes("Thunder")
    ) {

        body.style.background =
            "linear-gradient(135deg,#434343,#000000)";
    }

    else if (
        weather.includes("Snow")
    ) {

        body.style.background =
            "linear-gradient(135deg,#e6dada,#274046)";
    }

    else {

        body.style.background =
            "linear-gradient(135deg,#43e97b,#38f9d7)";
    }

    body.style.transition =
        "background 1s ease";
}

// ==========================
// WEATHER CODE CONVERTER
// ==========================

function getWeatherDescription(code) {

    const weatherCodes = {

        0: "Clear Sky",

        1: "Mainly Clear",

        2: "Partly Cloudy",

        3: "Overcast",

        45: "Fog",

        48: "Depositing Fog",

        51: "Light Drizzle",

        53: "Moderate Drizzle",

        55: "Dense Drizzle",

        61: "Slight Rain",

        63: "Moderate Rain",

        65: "Heavy Rain",

        71: "Slight Snow",

        73: "Moderate Snow",

        75: "Heavy Snow",

        80: "Rain Showers",

        81: "Moderate Showers",

        82: "Violent Showers",

        95: "Thunderstorm",

        96: "Thunderstorm with Hail",

        99: "Severe Thunderstorm"
    };

    return weatherCodes[code] || "Unknown Weather";
}

// ==========================
// PRESS ENTER TO SEARCH
// ==========================

document
.getElementById("cityInput")
.addEventListener("keypress", function(e) {

    if (e.key === "Enter") {

        getWeather();
    }
});
