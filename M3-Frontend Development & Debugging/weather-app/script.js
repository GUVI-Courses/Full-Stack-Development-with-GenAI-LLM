const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const loading = document.getElementById("loading");
const weatherCard = document.querySelector(".weather-card");

const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const cityName = document.getElementById("cityName");
const dateTime = document.getElementById("dateTime");
const weatherIcon = document.getElementById("weatherIcon");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const cloud = document.getElementById("cloud");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", event => {
    if (event.key === "Enter") getWeather();
});

function getWeatherInfo(code) {
    if (code === 0) return ["Clear Sky", "fa-sun"];
    if (code <= 3) return ["Partly Cloudy", "fa-cloud-sun"];
    if (code <= 48) return ["Fog", "fa-smog"];
    if (code <= 57) return ["Drizzle", "fa-cloud-rain"];
    if (code <= 67) return ["Rain", "fa-cloud-showers-heavy"];
    if (code <= 77) return ["Snow", "fa-snowflake"];
    if (code <= 82) return ["Rain Showers", "fa-cloud-showers-heavy"];
    if (code <= 99) return ["Thunderstorm", "fa-bolt"];
    return ["Unknown", "fa-question"];
}

const formatTime = iso => new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        loading.innerText = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    loading.innerText = "Loading...";
    weatherCard.style.display = "none";
    searchBtn.disabled = true;

    try {
        const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
        const locationResponse = await fetch(geocodingUrl);

        if (!locationResponse.ok) {
            throw new Error("Unable to look up this city.");
        }

        const location = await locationResponse.json();

        if (!location.results || location.results.length === 0) {
            loading.innerText = "City not found!";
            return;
        }

        const { latitude, longitude, name: place, country } = location.results[0];
        const params = "current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure,cloud_cover&daily=sunrise,sunset&timezone=auto";
        const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&${params}`;

        const forecastResponse = await fetch(forecastUrl);

        if (!forecastResponse.ok) {
            throw new Error("Unable to retrieve weather data.");
        }

        const { current, daily } = await forecastResponse.json();

        loading.innerText = "";
        weatherCard.style.display = "block";

        temperature.innerHTML = `${current.temperature_2m}<span>°C</span>`;
        feelsLike.innerText = `${current.apparent_temperature}°C`;
        cityName.innerHTML = `<i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${place}, ${country}`;
        dateTime.innerText = new Date().toLocaleString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        });

        humidity.innerText = `${current.relative_humidity_2m}%`;
        wind.innerText = `${current.wind_speed_10m} km/h`;
        pressure.innerText = `${current.surface_pressure} hPa`;
        cloud.innerText = `${current.cloud_cover}%`;
        sunrise.innerText = formatTime(daily.sunrise[0]);
        sunset.innerText = formatTime(daily.sunset[0]);

        const [weatherText, icon] = getWeatherInfo(current.weather_code);
        condition.innerText = weatherText;
        weatherIcon.className = `fa-solid ${icon}`;
    } catch (error) {
        loading.innerText = "Something went wrong!";
        weatherCard.style.display = "none";
        console.error(error);
    } finally {
        searchBtn.disabled = false;
    }
}
