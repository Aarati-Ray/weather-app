
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const getWeather = async (city) => {
    if (!API_KEY) {
        throw new Error("API key is missing. Check your .env file.");
    }

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
        console.log("Weather API error:", data);
        throw new Error(data.message || "Unable to fetch weather.");
    }

    return data;
};
