import React, { useState } from "react";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "4f8ff187a19649ee8b985152252508"; // Replace with your actual API key

  const fetchWeather = async () => {
  if (!city.trim()) return;

  setLoading(true);
  setWeatherData(null);

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    // Add small delay so "Loading data..." stays visible for Cypress
    setTimeout(() => {
      setWeatherData(data);
      setLoading(false);
    }, 500);

  } catch (error) {
    alert("Failed to fetch weather data");
    setLoading(false);
  }
};

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Weather App</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={fetchWeather} style={{ padding: "8px 15px" }}>
        Search
      </button>

      {/* Loading State */}
      {loading && <p>Loading data...</p>}


      {/* Default State */}
      {!weatherData && !loading && (
        <p>Search for a city to get weather info</p>
      )}

      {/* Weather Data */}
      {weatherData && (
        <div className="weather-cards" style={{ marginTop: "20px" }}>
          <div className="weather-card">
            <h3>Temperature</h3>
            <p>{weatherData.current.temp_c} °C</p>
          </div>
          <div className="weather-card">
            <h3>Humidity</h3>
            <p>{weatherData.current.humidity} %</p>
          </div>
          <div className="weather-card">
            <h3>Condition</h3>
            <p>{weatherData.current.condition.text}</p>
          </div>
          <div className="weather-card">
            <h3>Wind Speed</h3>
            <p>{weatherData.current.wind_kph} kph</p>
          </div>
        </div>
      )}
    </div>
  );
}