import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TravelTips() {
  const navigate = useNavigate();

  const weather = localStorage.getItem("currentWeather");
  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) {
      navigate("/login");
    }
  }, [navigate]);
const getTips = () => {
  switch (weather) {

    case "fog":
      return [
        "🚗 Drive slowly with fog lights",
        "👁️ Maintain safe distance",
        "⏰ Avoid early travel"
      ];

    case "rain":
    case "heavy rain":
      return [
        "☔ Carry umbrella",
        "👟 Wear waterproof shoes",
        "🚫 Avoid flooded roads"
      ];

    case "clear sky":
      return [
        "🌞 Great for travel",
        "🕶️ Use sunscreen",
        "💧 Stay hydrated"
      ];

    case "cloudy":
      return [
        "🌤️ Good for travel",
        "🧥 Carry light jacket"
      ];

    case "snow":
      return [
        "🧥 Wear warm clothes",
        "⚠️ Avoid slippery roads"
      ];

    default:
      return ["🌍 Open weather page first"];
  }
};
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🌍 Weather-Based Travel Tips
      </h1>

      <h2 className="text-center text-lg mb-4">
        Current Weather: {weather || "Not Found"}
      </h2>

      <div>
        {getTips().map((tip, index) => (
          <div
            key={index}
            className="bg-white p-3 rounded shadow text-center"
          >
            {tip}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-10 mt-6">

  
 <div className="bg-white p-5 rounded-xl shadow-lg border h-60 bg-[url('/places.png')] bg-cover bg-center flex flex-col items-center justify-center text-center">
  <h3 className="text-xl font-bold mb-2">📍 Famous Places</h3>
  <p className="text-white font-bold">
    Discover popular landmarks, historical sites, and must-visit attractions that make each destination unique and memorable.
  </p>
</div>

<div className="bg-white p-5 rounded-xl shadow-lg border h-60 bg-[url('/food.png')] bg-cover bg-center flex flex-col items-center justify-center text-center">
  <h3 className="text-xl font-bold mb-2">🍛 Famous Food</h3>
  <p className="text-white font-bold">
    Explore local cuisines, traditional dishes, and authentic flavors that showcase the culture and heritage of every city.
  </p>
</div>

<div className="bg-white p-5 rounded-xl shadow-lg border h-60 bg-[url('/hotels.png')] bg-cover bg-center flex flex-col items-center justify-center text-center">
  <h3 className="text-xl font-bold mb-2">🏨 Nearby Hotels</h3>
  <p className="text-white font-bold">
    Find comfortable accommodations, budget-friendly stays, and luxury hotels for a relaxing travel experience.
  </p>
</div>

<div className="bg-white p-5 rounded-xl shadow-lg border h-60 bg-[url('/events.png')] bg-cover bg-center flex flex-col items-center justify-center text-center">
  <h3 className="text-xl font-bold mb-2">🎉 Events</h3>
  <p className="text-white font-bold">
    Stay updated with local festivals, cultural celebrations, concerts, and special events happening around your destination.
  </p>
</div>

</div>
<div className="text-center mt-8 mb-6">
  <h2 className="text-2xl font-bold">
    ✈️ Travel Smarter, Explore Better
  </h2>
  <p className="text-gray-600 mt-2">
    Discover attractions, local food, accommodations, and events to make your journey more enjoyable and memorable.
  </p>
</div>
    </div>
  );
}

export default TravelTips