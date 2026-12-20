
/* ============================================
   NIVORA — PREMIUM WEATHER DASHBOARD
   Weather API: Open-Meteo
   Outside, in focus.
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // =========================================
    // DOM ELEMENTS
    // =========================================

    const elements = {
        searchForm: document.getElementById("searchForm"),
        cityInput: document.getElementById("cityInput"),
        searchBtn: document.getElementById("searchBtn"),

        locationBtn: document.getElementById("locationBtn"),
        refreshBtn: document.getElementById("refreshBtn"),

        loading: document.getElementById("loading"),
        errorMessage: document.getElementById("errorMessage"),
        errorText: document.getElementById("errorText"),

        weatherContent: document.getElementById("weatherContent"),

        cityName: document.getElementById("cityName"),
        temperature: document.getElementById("temperature"),
        weatherDescription: document.getElementById("weatherDescription"),
        weatherIcon: document.getElementById("weatherIcon"),
        feelsLike: document.getElementById("feelsLike"),
        updatedTime: document.getElementById("updatedTime"),

        humidity: document.getElementById("humidity"),
        windSpeed: document.getElementById("windSpeed"),
        pressure: document.getElementById("pressure"),
        visibility: document.getElementById("visibility"),

        forecastContainer: document.getElementById("forecastContainer"),

        humidityHighlight: document.getElementById("humidityHighlight"),
        windHighlight: document.getElementById("windHighlight"),
        pressureHighlight: document.getElementById("pressureHighlight"),
        visibilityHighlight: document.getElementById("visibilityHighlight")
    };


    // =========================================
    // API CONFIGURATION
    // =========================================

    const API = {
        geocoding: "https://geocoding-api.open-meteo.com/v1/search",
        forecast: "https://api.open-meteo.com/v1/forecast"
    };

    const DEFAULT_CITY = {
        name: "Madurai",
        country: "India",
        latitude: 9.9252,
        longitude: 78.1198
    };

    let currentLocation = {
        name: DEFAULT_CITY.name,
        country: DEFAULT_CITY.country,
        latitude: DEFAULT_CITY.latitude,
        longitude: DEFAULT_CITY.longitude
    };


    // =========================================
    // WEATHER CODE INFORMATION
    // =========================================

    function getWeatherInfo(code, isDay = true) {

        const weatherConditions = {

            0: {
                description: "Clear Sky",
                day: "fa-sun",
                night: "fa-moon"
            },

            1: {
                description: "Mainly Clear",
                day: "fa-sun",
                night: "fa-moon"
            },

            2: {
                description: "Partly Cloudy",
                day: "fa-cloud-sun",
                night: "fa-cloud-moon"
            },

            3: {
                description: "Overcast",
                day: "fa-cloud",
                night: "fa-cloud"
            },

            45: {
                description: "Foggy",
                day: "fa-smog",
                night: "fa-smog"
            },

            48: {
                description: "Depositing Rime Fog",
                day: "fa-smog",
                night: "fa-smog"
            },

            51: {
                description: "Light Drizzle",
                day: "fa-cloud-rain",
                night: "fa-cloud-rain"
            },

            53: {
                description: "Moderate Drizzle",
                day: "fa-cloud-rain",
                night: "fa-cloud-rain"
            },

            55: {
                description: "Dense Drizzle",
                day: "fa-cloud-showers-heavy",
                night: "fa-cloud-showers-heavy"
            },

            56: {
                description: "Light Freezing Drizzle",
                day: "fa-cloud-rain",
                night: "fa-cloud-rain"
            },

            57: {
                description: "Dense Freezing Drizzle",
                day: "fa-cloud-showers-heavy",
                night: "fa-cloud-showers-heavy"
            },

            61: {
                description: "Slight Rain",
                day: "fa-cloud-rain",
                night: "fa-cloud-rain"
            },

            63: {
                description: "Moderate Rain",
                day: "fa-cloud-showers-heavy",
                night: "fa-cloud-showers-heavy"
            },

            65: {
                description: "Heavy Rain",
                day: "fa-cloud-showers-heavy",
                night: "fa-cloud-showers-heavy"
            },

            66: {
                description: "Light Freezing Rain",
                day: "fa-cloud-rain",
                night: "fa-cloud-rain"
            },

            67: {
                description: "Heavy Freezing Rain",
                day: "fa-cloud-showers-heavy",
                night: "fa-cloud-showers-heavy"
            },

            71: {
                description: "Slight Snow",
                day: "fa-snowflake",
                night: "fa-snowflake"
            },

            73: {
                description: "Moderate Snow",
                day: "fa-snowflake",
                night: "fa-snowflake"
            },

            75: {
                description: "Heavy Snow",
                day: "fa-snowflake",
                night: "fa-snowflake"
            },

            77: {
                description: "Snow Grains",
                day: "fa-snowflake",
                night: "fa-snowflake"
            },

            80: {
                description: "Slight Rain Showers",
                day: "fa-cloud-sun-rain",
                night: "fa-cloud-moon-rain"
            },

            81: {
                description: "Moderate Rain Showers",
                day: "fa-cloud-showers-heavy",
                night: "fa-cloud-showers-heavy"
            },

            82: {
                description: "Violent Rain Showers",
                day: "fa-cloud-bolt",
                night: "fa-cloud-bolt"
            },

            85: {
                description: "Slight Snow Showers",
                day: "fa-snowflake",
                night: "fa-snowflake"
            },

            86: {
                description: "Heavy Snow Showers",
                day: "fa-snowflake",
                night: "fa-snowflake"
            },

            95: {
                description: "Thunderstorm",
                day: "fa-cloud-bolt",
                night: "fa-cloud-bolt"
            },

            96: {
                description: "Thunderstorm with Hail",
                day: "fa-cloud-bolt",
                night: "fa-cloud-bolt"
            },

            99: {
                description: "Heavy Thunderstorm",
                day: "fa-cloud-bolt",
                night: "fa-cloud-bolt"
            }

        };

        const condition = weatherConditions[code] || {
            description: "Weather Unavailable",
            day: "fa-cloud",
            night: "fa-cloud"
        };

        return {
            description: condition.description,
            icon: isDay ? condition.day : condition.night
        };
    }


    // =========================================
    // FORMAT DATE
    // =========================================

    function formatDate(dateString, options = {}) {

        const date = new Date(`${dateString}T12:00:00`);

        return date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            ...options
        });
    }


    // =========================================
    // SHOW LOADING
    // =========================================

    function showLoading(show) {

        elements.loading.classList.toggle("hidden", !show);

        if (elements.searchBtn) {
            elements.searchBtn.disabled = show;
            elements.searchBtn.style.opacity = show ? "0.6" : "1";
        }

        if (elements.refreshBtn) {
            elements.refreshBtn.disabled = show;
        }

        if (elements.weatherContent) {
            elements.weatherContent.style.opacity = show ? "0.5" : "1";
        }
    }


    // =========================================
    // SHOW ERROR
    // =========================================

    function showError(message) {

        elements.errorText.textContent = message;

        elements.errorMessage.classList.remove("hidden");
    }


    function hideError() {

        elements.errorMessage.classList.add("hidden");
    }


    // =========================================
    // FETCH DATA
    // =========================================

    async function fetchData(url) {

        let response;

        try {

            response = await fetch(url);

        } catch (error) {

            throw new Error(
                "Network error. Please check your internet connection."
            );

        }

        if (!response.ok) {

            throw new Error(
                `Weather service error (${response.status}). Please try again.`
            );

        }

        return await response.json();
    }


    // =========================================
    // SEARCH CITY
    // =========================================

    async function searchCity(cityName) {

        const url = new URL(API.geocoding);

        url.searchParams.set("name", cityName);
        url.searchParams.set("count", "1");
        url.searchParams.set("language", "en");
        url.searchParams.set("format", "json");

        const data = await fetchData(url);

        if (!data.results || data.results.length === 0) {

            throw new Error(
                "City not found. Please enter a valid city name."
            );

        }

        const city = data.results[0];

        return {
            name: city.name,
            country: city.country || "",
            latitude: city.latitude,
            longitude: city.longitude
        };
    }


    // =========================================
    // GET WEATHER DATA
    // =========================================

    async function getWeatherData(latitude, longitude) {

        const url = new URL(API.forecast);

        url.searchParams.set("latitude", latitude);
        url.searchParams.set("longitude", longitude);

        url.searchParams.set(
            "current",
            [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "is_day",
                "precipitation",
                "weather_code",
                "surface_pressure",
                "wind_speed_10m",
                "visibility"
            ].join(",")
        );

        url.searchParams.set(
            "daily",
            [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min"
            ].join(",")
        );

        url.searchParams.set("timezone", "auto");
        url.searchParams.set("forecast_days", "6");

        return await fetchData(url);
    }


    // =========================================
    // UPDATE CURRENT WEATHER
    // =========================================

    function updateCurrentWeather(data, location) {

        const current = data.current;

        const weather = getWeatherInfo(
            current.weather_code,
            current.is_day === 1
        );

        const temperature = Math.round(current.temperature_2m);
        const feelsLike = Math.round(current.apparent_temperature);

        const humidity = Math.round(current.relative_humidity_2m);
        const wind = Math.round(current.wind_speed_10m);

        const pressure = Math.round(current.surface_pressure);

        const visibility = current.visibility != null
            ? (current.visibility / 1000).toFixed(1)
            : "--";


        // Location

        elements.cityName.textContent =
            `${location.name}, ${location.country}`;


        // Temperature

        elements.temperature.textContent = temperature;

        elements.feelsLike.textContent = `${feelsLike}°C`;


        // Weather description

        elements.weatherDescription.textContent =
            weather.description;


        // Weather icon

        elements.weatherIcon.className =
            `fa-solid ${weather.icon}`;


        // Weather details

        elements.humidity.textContent = `${humidity}%`;

        elements.windSpeed.textContent = `${wind} km/h`;

        elements.pressure.textContent = `${pressure} hPa`;

        elements.visibility.textContent = `${visibility} km`;


        // Today's highlights

        elements.humidityHighlight.textContent =
            `${humidity}%`;

        elements.windHighlight.textContent =
            `${wind} km/h`;

        elements.pressureHighlight.textContent =
            `${pressure} hPa`;

        elements.visibilityHighlight.textContent =
            `${visibility} km`;


        // Update time

        const updateTime = new Date();

        elements.updatedTime.innerHTML =
            `<i class="fa-regular fa-clock"></i> Updated at ${
                updateTime.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
            }`;
    }


    // =========================================
    // UPDATE 5-DAY FORECAST
    // =========================================

    function updateForecast(data) {

        const daily = data.daily;

        elements.forecastContainer.innerHTML = "";

        // Skip today and display the following five days

        for (let i = 1; i <= 5; i++) {

            const date = daily.time[i];

            const maxTemp = Math.round(
                daily.temperature_2m_max[i]
            );

            const minTemp = Math.round(
                daily.temperature_2m_min[i]
            );

            const weather = getWeatherInfo(
                daily.weather_code[i],
                true
            );

            const card = document.createElement("article");

            card.className = "forecast-card";

            const day = document.createElement("p");
            day.className = "day";
            day.textContent = formatDate(date, {
                weekday: "short"
            });

            const icon = document.createElement("div");
            icon.className = "forecast-icon";

            const iconElement = document.createElement("i");
            iconElement.className = `fa-solid ${weather.icon}`;

            icon.appendChild(iconElement);

            const description = document.createElement("p");
            description.className = "forecast-desc";
            description.textContent = weather.description;

            const temperature = document.createElement("p");
            temperature.className = "forecast-temp";

            const max = document.createElement("strong");
            max.textContent = `${maxTemp}°`;

            const min = document.createElement("span");
            min.textContent = `${minTemp}°`;

            temperature.append(max, min);

            card.append(
                day,
                icon,
                description,
                temperature
            );

            elements.forecastContainer.appendChild(card);
        }
    }


    // =========================================
    // SAVE LAST CITY
    // =========================================

    function saveLastCity(location) {

        try {

            localStorage.setItem(
                "nivoraLastCity",
                JSON.stringify(location)
            );

        } catch (error) {

            console.warn("Unable to save city preference.");

        }
    }


    // =========================================
    // GET LAST CITY
    // =========================================

    function getLastCity() {

        try {

            const saved = localStorage.getItem("nivoraLastCity");

            return saved ? JSON.parse(saved) : null;

        } catch (error) {

            return null;

        }
    }


    // =========================================
    // MAIN WEATHER FUNCTION
    // =========================================

    async function loadWeather(location) {

        showLoading(true);
        hideError();

        try {

            const data = await getWeatherData(
                location.latitude,
                location.longitude
            );

            if (!data.current || !data.daily) {
                throw new Error("Weather data is incomplete.");
            }

            currentLocation = location;

            updateCurrentWeather(data, location);

            updateForecast(data);

            saveLastCity(location);

            console.log("NIVORA: Weather updated successfully.");

        } catch (error) {

            console.error("NIVORA Weather Error:", error);

            showError(
                error.message ||
                "Unable to load weather. Please try again."
            );

        } finally {

            showLoading(false);

        }
    }


    // =========================================
    // SEARCH FORM EVENT
    // =========================================

    elements.searchForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();

            const cityName = elements.cityInput.value.trim();

            if (!cityName) {

                showError("Please enter a city name.");

                return;
            }

            showLoading(true);
            hideError();

            try {

                const location = await searchCity(cityName);

                await loadWeather(location);

                elements.cityInput.value = "";

            } catch (error) {

                showError(error.message);

                showLoading(false);

            }

        }
    );


    // =========================================
    // CURRENT LOCATION
    // =========================================

    elements.locationBtn.addEventListener(
        "click",
        () => {

            hideError();

            if (!navigator.geolocation) {

                showError(
                    "Geolocation is not supported by your browser."
                );

                return;
            }

            showLoading(true);

            navigator.geolocation.getCurrentPosition(

                async (position) => {

                    const location = {
                        name: "Your Location",
                        country: "",
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    };

                    await loadWeather(location);

                },

                (error) => {

                    showLoading(false);

                    let message =
                        "Unable to access your location.";

                    if (error.code === error.PERMISSION_DENIED) {
                        message =
                            "Location permission denied. Please allow location access.";
                    }

                    if (error.code === error.POSITION_UNAVAILABLE) {
                        message =
                            "Your current location is unavailable.";
                    }

                    if (error.code === error.TIMEOUT) {
                        message =
                            "Location request timed out. Please try again.";
                    }

                    showError(message);

                },

                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000
                }

            );

        }
    );


    // =========================================
    // REFRESH WEATHER
    // =========================================

    elements.refreshBtn.addEventListener(
        "click",
        () => {

            loadWeather(currentLocation);

        }
    );


    // =========================================
    // INITIALIZE DASHBOARD
    // =========================================

    async function initializeDashboard() {

        const savedCity = getLastCity();

        const initialLocation = savedCity || DEFAULT_CITY;

        await loadWeather(initialLocation);

    }


    // Start NIVORA

    initializeDashboard();

});
