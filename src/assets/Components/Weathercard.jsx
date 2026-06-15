import React, { useState, useEffect } from "react";
import axios from "axios";
import Searchbar from "./Searchbar";
import Forecast from "./Forecast";
import { useNavigate } from "react-router-dom";

function Weathercard({ city }) {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!city) return;
    fetchWeather(city);
  }, [city]);

  const getWeatherInfo = (code) => {
    if (code === 0) return { text: "Clear Sky" };
    if (code >= 1 && code <= 3) return { text: "Cloudy" };
    if (code >= 45 && code <= 48) return { text: "Fog" };
    if (code >= 51 && code <= 67) return { text: "Rain" };
    if (code >= 71 && code <= 77) return { text: "Snow" };
    if (code >= 80 && code <= 82) return { text: "Heavy Rain" };
    return { text: "Clear Sky" };
  };

  const fetchWeather = async (cityName) => {
    try {
      setError("");

      const geoRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
      );

      const location = geoRes.data.results?.[0];

      if (!location) {
        setError("City not found");
        return;
      }

     const weatherRes = await axios.get(
  `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weathercode&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
);

      const current = weatherRes.data.current;
      const info = getWeatherInfo(current.weathercode);

      setWeather({
        city: location.name,
        temp: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        weatherText: info.text.trim(),
       forecast: weatherRes.data.daily
      });
      

      localStorage.setItem("currentWeather", info.text.toLowerCase());
    } catch (err) {
      setError("Failed to fetch weather data");
    }
  };

  const getWeatherVideo = (weatherType) => {
  if (!weatherType) return "/clearsky.mp4";

  const type = weatherType.toLowerCase();

  if (type.includes("clear")) return "/sunny.mp4";
  if (type.includes("cloud")) return "/cloudy.mp4";
  if (type.includes("rain")) return "/rain.mp4";
  if (type.includes("heavy")) return "/heavyrain.mp4";
  if (type.includes("fog")) return "/fog.mp4";
  if (type.includes("snow")) return "/snow.mp4";

  return "/clearsky.mp4";
};

return (
  <div className="relative w-full min-h-[calc(100vh-120px)] overflow-hidden">
    
    
   <video
  key={weather?.weatherText}
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src={getWeatherVideo(weather?.weatherText)} type="video/mp4" />
</video>

  
    <div className="absolute inset-0 bg-black/40"></div>


    <div className="relative z-10 p-6 text-white h-full overflow-y-auto">
      
      <h1 className="text-4xl font-bold text-center mb-6">
        Weather Dashboard
      </h1>

      <Searchbar />

      {error && (
        <p className="text-red-400 text-center mt-4">{error}</p>
      )}

      {weather && (
        <div className="p-6 text-center">
          <h2 className="text-2xl font-bold mb-2">{weather.city}</h2>

          <p className="text-lg font-semibold mb-3">
            {weather.weatherText}
          </p>
<div className="grid grid-cols-3 gap-10 mt-4">

  <div className="bg-[url('/temp.png')] bg-cover bg-center h-32 rounded-lg text-center font-bold flex flex-col justify-center">
    <h1 className="text-sm">TEMPERATURE</h1>
    <p>🌡 {weather.temp}°C</p>
  </div>

  <div className="bg-[url('/humidity.png')] bg-cover bg-center h-32 rounded-lg text-center font-bold flex flex-col justify-center">
    <h1 className="text-sm">HUMIDITY</h1>
    <p>💧 {weather.humidity}%</p>
  </div>

  <div className="bg-[url('/wind.png')] bg-cover bg-center h-32 rounded-lg text-center font-bold flex flex-col justify-center">
    <h1 className="text-sm">WIND SPEED</h1>
    <p>💨 {weather.wind} km/h</p>
  </div>
          </div>
        </div>
      )}

      {weather && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => navigate("/traveltips")}
            className="bg-green-600 px-4 py-2 rounded"
          >
            🌍 Travel Tips
          </button>
        </div>
      )}
{weather?.forecast && (
  <Forecast forecast={weather.forecast} />
)}
    </div>
  </div>
);
}
export default Weathercard