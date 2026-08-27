# Weather Website

A beautiful, modern weather website built with Python (Flask), HTML, CSS, and JavaScript.

## Features

- 🌤️ Real-time weather information for any city
- 📱 Responsive design that works on all devices
- 🎨 Modern, beautiful UI with smooth animations
- ⚡ Fast and efficient API integration
- 📊 Detailed weather metrics (humidity, wind speed, pressure, visibility, etc.)
- 🌅 Sunrise and sunset times

## Setup Instructions

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Get a free API key from OpenWeatherMap:**
   - Visit [https://openweathermap.org/api](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

3. **Configure the API key:**
   - Copy `.env.example` to `.env`
   - Replace `your_openweathermap_api_key_here` with your actual API key
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` and add your API key.

4. **Run the application:**
   ```bash
   python app.py
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:5000`
   - Enter a city name and search for weather information!

## Project Structure

```
.
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── .env.example          # Example environment variables file
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── style.css         # CSS styling
    └── script.js         # JavaScript for interactivity
```

## Technologies Used

- **Backend:** Python, Flask
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **API:** OpenWeatherMap API
- **Styling:** Modern CSS with gradients and animations

## License

This project is open source and available for personal and commercial use.

