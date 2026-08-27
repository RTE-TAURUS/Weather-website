const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherInfo = document.getElementById('weatherInfo');

// Elements for displaying weather data
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const tempMax = document.getElementById('tempMax');
const tempMin = document.getElementById('tempMin');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');

// Function to format time from timestamp
function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
}

// Function to show/hide elements
function showElement(element) {
    element.classList.remove('hidden');
}

function hideElement(element) {
    element.classList.add('hidden');
}

// Function to fetch weather data
async function fetchWeather(city) {
    // Show loading, hide error and weather info
    showElement(loading);
    hideElement(error);
    hideElement(weatherInfo);

    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}&units=metric`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch weather data');
        }

        // Display weather data
        cityName.textContent = data.city;
        country.textContent = data.country;
        temperature.textContent = `${data.temperature}°C`;
        description.textContent = data.description;
        feelsLike.textContent = `${data.feels_like}°C`;
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
        weatherIcon.alt = data.description;
        humidity.textContent = `${data.humidity}%`;
        windSpeed.textContent = `${data.wind_speed} km/h`;
        pressure.textContent = `${data.pressure} hPa`;
        visibility.textContent = data.visibility ? `${data.visibility} km` : 'N/A';
        tempMax.textContent = `${data.temp_max}°C`;
        tempMin.textContent = `${data.temp_min}°C`;
        sunrise.textContent = formatTime(data.sunrise);
        sunset.textContent = formatTime(data.sunset);

        // Hide loading, show weather info
        hideElement(loading);
        showElement(weatherInfo);

    } catch (err) {
        // Hide loading, show error
        hideElement(loading);
        error.textContent = err.message;
        showElement(error);
        hideElement(weatherInfo);
    }
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

// Load default city on page load
window.addEventListener('load', () => {
    fetchWeather('London');
});

