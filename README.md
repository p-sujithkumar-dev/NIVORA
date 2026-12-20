# SkyCast — Live Weather Dashboard

A responsive weather dashboard built with HTML, CSS and vanilla JavaScript. It uses the free Open-Meteo Geocoding and Forecast APIs; no API key is required.

## Features
- Search for a city and retrieve its coordinates.
- Display current temperature, weather condition, wind speed and local time.
- Show a five-day forecast with daily high and low temperatures.
- Loading, empty-input, city-not-found and network/API error states.
- Remember the last searched city with `localStorage`.
- Responsive layout for desktop and mobile.

## Run locally
1. Open this folder in Visual Studio Code.
2. Start `index.html` with the Live Server extension.
3. Search for a city such as Madurai, Chennai or London.

You can also open `index.html` directly in a modern browser, but Live Server is recommended.

## Icons
Font Awesome 6 is loaded from cdnjs. An internet connection is required for the icon font.

## APIs
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`

## Error handling
The app checks `response.ok` before reading API JSON. It validates empty input before making a request, shows a clear message when no city is found, and catches network/API errors. The search button is disabled while requests are in progress to prevent repeated submissions.

## Publish with GitHub Pages
1. Create a GitHub repository and upload `index.html`, `style.css`, `script.js` and `README.md`.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then save.
5. Wait for the deployment and open the generated Pages URL.

## Data attribution
Weather data from [Open-Meteo](https://open-meteo.com/).
