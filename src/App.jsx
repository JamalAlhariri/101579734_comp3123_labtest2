import React, { useState, useEffect } from 'react';
import { from } from 'rxjs';
import sampleWeather from './weather_api_output.json';

const apiKey = (import.meta.env.VITE_WEATHER_API_KEY || '').trim();

function WeatherCard({ weather }) {
    const condition = weather.weather[0];
    const temperature = (kelvin) => Math.round(kelvin - 273.15);

    return (
        <section className="weather-card">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <img className="weather-icon"
                src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                alt={condition.description} />
            <div className="temperature">{temperature(weather.main.temp)}°C</div>
            <p className="condition">{condition.description}</p>
            <p>Feels like {temperature(weather.main.feels_like)}°C</p>

            <div className="details">
                <div>Humidity <strong>{weather.main.humidity}%</strong></div>
                <div>Wind <strong>{weather.wind.speed} m/s</strong></div>
                <div>Pressure <strong>{weather.main.pressure} hPa</strong></div>
                <div>Cloud cover <strong>{weather.clouds.all}%</strong></div>
                <div>Minimum <strong>{temperature(weather.main.temp_min)}°C</strong></div>
                <div>Maximum <strong>{temperature(weather.main.temp_max)}°C</strong></div>
            </div>
        </section>
    );
}

function App() {
    const [city, setCity] = useState('Toronto');
    const [searchCity, setSearchCity] = useState('Toronto');
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setError('');
        setWeather(null);
        setLoading(true);

        if (!apiKey) {
            if (searchCity.toLowerCase() === 'toronto') {
                setWeather(sampleWeather);
            } else {
                setError('Sample mode only has Toronto. Add an API key to search other cities.');
            }
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity)}&appid=${encodeURIComponent(apiKey)}`;

        const request = fetch(url, { signal: controller.signal })
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.message || 'Could not get weather.');
                }
                return data;
            });

        const subscription = from(request).subscribe({
            next(data) {
                setWeather(data);
                setLoading(false);
            },
            error(err) {
                setError(err.message);
                setLoading(false);
            }
        });

        return () => {
            subscription.unsubscribe();
            controller.abort();
        };
    }, [searchCity]);

    function handleSearch(event) {
        event.preventDefault();
        if (city.trim()) {
            setSearchCity(city.trim());
        }
    }

    return (
        <main className="app">
            <h1>City Weather</h1>
            <p className="subtitle">Search for the weather in a city.</p>
            <form onSubmit={handleSearch} className="search">
                <input type="text" value={city} required aria-label="City name"
                    placeholder="Enter city name" onChange={(e) => setCity(e.target.value)} />
                <button type="submit">Search</button>
            </form>
            {!apiKey && <p className="sample">Sample data only (not live weather)</p>}
            {loading && <p role="status">Loading weather...</p>}
            {error && <p className="error" role="alert">{error}</p>}
            {weather && <WeatherCard weather={weather} />}
            <footer>Weather data from OpenWeatherMap</footer>
        </main>
    );
}

export default App;
