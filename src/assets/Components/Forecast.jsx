import React from "react";

const getWeatherInfo = (code) => {
  if (code === 0) return "Clear Sky";
  if (code >= 1 && code <= 3) return "Cloudy";
  if (code >= 45 && code <= 48) return "Fog";
  if (code >= 51 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Heavy Rain";
  return "Clear Sky";
};

function Forecast({ forecast }) {
  if (!forecast) return null;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold text-center mb-4">
        7 Day Forecast
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
        {forecast.time.map((day, index) => (
          <div
            key={index}
            className="bg-white/20 p-3 rounded-lg text-center backdrop-blur"
          >
            <p className="text-sm">
              {new Date(day).toDateString().slice(0, 10)}
            </p>

            <p className="font-semibold">
              {getWeatherInfo(forecast.weathercode[index])}
            </p>

            <p>
              🌡 {forecast.temperature_2m_max[index]}° 
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast