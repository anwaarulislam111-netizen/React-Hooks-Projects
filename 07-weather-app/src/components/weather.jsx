import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");

    const API_KEY = import.meta.env.VITE_API_KEY;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setWeather(data);
        setError("");
      } else {
        setWeather(null);
        setError("City not found ❌");
      }
    } catch (err) {
      setWeather(null);
      setError("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-600">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 text-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          🌤️ Weather App
        </h1>

        <input
          type="text"
          placeholder="Enter City"
          className="border-2 border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:border-blue-500"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchWeather();
            }
          }}
        />

        <button
          onClick={searchWeather}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-4 hover:bg-blue-700 transition duration-300 w-full disabled:bg-gray-400"
        >
          {loading ? "Searching..." : "Search"}
        </button>

        {loading && (
          <p className="mt-4 text-blue-600 font-semibold">
            Loading weather... ⏳
          </p>
        )}

        {error && <p className="mt-4 text-red-500 font-semibold">{error}</p>}

        {weather && (
          <>
            <h2 className="text-2xl font-bold mt-6">{weather.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="Weather Icon"
              className="mx-auto"
            />

            <p className="text-5xl font-bold text-blue-600 my-3">
              {weather.main.temp}°C
            </p>

            <p className="text-xl font-semibold">{weather.weather[0].main}</p>

            <p className="text-gray-600 capitalize">
              {weather.weather[0].description}
            </p>

            <div className="mt-6 space-y-3 text-left bg-gray-100 p-4 rounded-lg shadow">
              <p>🌍 Country: {weather.sys.country}</p>

              <p>🌡️ Feels Like: {weather.main.feels_like}°C</p>

              <p>⬇️ Min Temp: {weather.main.temp_min}°C</p>

              <p>⬆️ Max Temp: {weather.main.temp_max}°C</p>

              <p>💧 Humidity: {weather.main.humidity}%</p>

              <p>🌬️ Wind Speed: {weather.wind.speed} m/s</p>

              <p>👀 Visibility: {(weather.visibility / 1000).toFixed(1)} km</p>

              <p>📊 Pressure: {weather.main.pressure} hPa</p>

              <p>
                🌅 Sunrise:{" "}
                {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
              </p>

              <p>
                🌇 Sunset:{" "}
                {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
              </p>

              <p>
                🕒 Updated: {new Date(weather.dt * 1000).toLocaleTimeString()}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Weather;
