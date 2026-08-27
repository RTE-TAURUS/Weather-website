from flask import Flask, render_template, jsonify, request
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# Get API key from environment variable or use a default (you should set your own)
WEATHER_API_KEY = os.getenv('WEATHER_API_KEY', 'your_api_key_here')
WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather'

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/weather', methods=['GET'])
def get_weather():
    city = request.args.get('city', 'London')
    units = request.args.get('units', 'metric')
    
    if not WEATHER_API_KEY or WEATHER_API_KEY == 'your_api_key_here':
        return jsonify({
            'error': 'Weather API key not configured. Please set WEATHER_API_KEY in your .env file or environment variables.'
        }), 500
    
    try:
        params = {
            'q': city,
            'appid': WEATHER_API_KEY,
            'units': units
        }
        
        response = requests.get(WEATHER_API_URL, params=params, timeout=10)
        response.raise_for_status()
        
        data = response.json()
        
        weather_info = {
            'city': data['name'],
            'country': data['sys']['country'],
            'temperature': round(data['main']['temp']),
            'feels_like': round(data['main']['feels_like']),
            'description': data['weather'][0]['description'].title(),
            'icon': data['weather'][0]['icon'],
            'humidity': data['main']['humidity'],
            'wind_speed': round(data['wind']['speed'] * 3.6, 1),  # Convert m/s to km/h
            'pressure': data['main']['pressure'],
            'visibility': round(data.get('visibility', 0) / 1000, 1) if data.get('visibility') else None,
            'temp_min': round(data['main']['temp_min']),
            'temp_max': round(data['main']['temp_max']),
            'sunrise': data['sys']['sunrise'],
            'sunset': data['sys']['sunset']
        }
        
        return jsonify(weather_info)
    
    except requests.exceptions.RequestException as e:
        return jsonify({'error': f'Failed to fetch weather data: {str(e)}'}), 500
    except KeyError as e:
        return jsonify({'error': f'Unexpected API response format: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'An error occurred: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

