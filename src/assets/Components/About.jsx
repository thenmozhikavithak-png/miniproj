import React from "react";
import { Link } from "react-router-dom";
function About() {
  return (
    <>
    
    <div className="min-h-screen  bg-gray-100 p-5">
      <div className="text-center py-16">
  <h1 className="text-5xl font-bold mb-4">
    🌤 Weather & Travel Companion
  </h1>

  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
    Get accurate weather forecasts, discover travel tips, explore popular
    destinations, and plan your trips with confidence.
  </p>
</div>
<div className="relative mb-10">

  <video
    autoPlay
    loop
    muted
    className="w-full rounded-xl shadow-lg"
  >
    <source src="/travel.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/30 rounded-xl">
    <h1 className="text-white text-4xl font-bold mb-4">
      🌍 Explore the World
    </h1>

    <p className="text-white text-xl max-w-2xl px-4">
      "The journey of a thousand miles begins with a single step."
    </p>
  </div>

</div>
     <div className="grid md:grid-cols-3 gap-6">


  <div className="bg-[url('/w1.png')] bg-cover bg-center p-15 rounded-xl shadow-lg">
    <h2 className="text-2xl font-bold mb-3 text-white">
      🌦 Live Weather
    </h2>
    <p className="text-white">
      Check real-time temperature, humidity, wind speed, and weather
      conditions for cities around the world. Stay updated with accurate
      forecasts to plan your day and travel activities with confidence.
    </p>
  </div>

  <div className="bg-[url('/w2.png')] bg-cover bg-center p-15 rounded-xl shadow-lg">
    <h2 className="text-2xl font-bold mb-3 text-white">
      🧳 Travel Tips
    </h2>
    <p className="text-white">
      Receive weather-based travel recommendations, packing suggestions,
      and destination-specific advice to make every journey safer,
      smoother, and more enjoyable.
    </p>
  </div>

  
  <div className="bg-[url('/w3.png')] bg-cover bg-center p-15 rounded-xl shadow-lg">
    <h2 className="text-2xl font-bold mb-3 text-white">
      📍 Popular Destinations
    </h2>
    <p className="text-white">
      Explore famous tourist attractions, discover popular cities, and
      find the best time to visit based on current weather conditions
      and seasonal trends.
    </p>
  </div>

</div>
<div className="bg-white p-8 rounded-xl shadow-lg mt-12">
  <h2 className="text-3xl font-bold mb-4">
    Why Choose Weather & Travel?
  </h2>

  <ul className="space-y-3">
    <li>✅ Real-time weather information</li>
    <li>✅ 7-day weather forecast</li>
    <li>✅ Travel recommendations based on weather</li>
    <li>✅ Easy city search</li>
    <li>✅ User-friendly and responsive design</li>
  </ul>
</div>
<div className="bg-white p-8 rounded-xl shadow-lg mt-10">
  <h2 className="text-3xl font-semibold mb-4">
    Our Mission
  </h2>

  <p className="text-gray-700 leading-7">
    At Weather & Travel, our mission is to simplify travel planning by
    combining accurate weather forecasting with practical travel guidance.
    We believe that every journey becomes more enjoyable when travelers
    have access to reliable weather information and useful destination
    insights.
  </p>

  <p className="text-gray-700 leading-7 mt-4">
    Our platform helps users stay informed about current weather conditions,
    temperature changes, humidity levels, wind speed, and upcoming forecasts.
    By providing weather-based travel recommendations, we enable travelers
    to make better decisions, pack appropriately, and avoid unexpected
    weather-related challenges.
  </p>

  <p className="text-gray-700 leading-7 mt-4">
    Whether you're planning a weekend getaway, a business trip, or an
    exciting vacation, Weather & Travel aims to be your trusted companion.
    From discovering popular destinations to receiving personalized travel
    tips, our goal is to make every journey safer, smarter, and more
    memorable.
  </p>
</div>
<div className="text-center mt-12">
  <h2 className="text-3xl font-bold mb-4">
    Ready to Explore?
  </h2>

  <p className="mb-6 text-gray-600">
    Start checking weather forecasts and plan your next adventure today.
  </p>

  <Link
    to="/weather"
    className="bg-blue-600 text-white px-6 py-3 rounded-lg"
  >
    Check Weather
  </Link>
</div>

      
    </div></>
  );
}

export default About
