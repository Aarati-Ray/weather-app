
import { useState } from "react";
import { getWeather } from "../services/weatherService";

function Home() {
    const [city, setCity] = useState("Kathmandu");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchWeather = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getWeather(city);
            setWeather(data);

        } catch (err) {
            setError(err.message);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home">
            <h1>Weather App</h1>
            <p>Check the weather of your favourite cities.</p>

            <div className="search-box">
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city name"
                />

                <button onClick={searchWeather}>
                    Search
                </button>
            </div>

            {loading && <p>Loading weather...</p>}

            {error && <p>{error}</p>}

            {weather && (
                <div className="weather-card">
                    <h2>{weather.name}, {weather.sys.country}</h2>

                    <h1>{Math.round(weather.main.temp)}°C</h1>

                    <p>{weather.weather[0].description}</p>

                    <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt="Weather icon"
                    />

                    <p>Feels like: {Math.round(weather.main.feels_like)}°C</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                    <p>Wind Speed: {weather.wind.speed} m/s</p>
                </div>
            )}
        </div>
    );
}

export default Home;
