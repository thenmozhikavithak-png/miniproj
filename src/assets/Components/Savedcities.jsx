import React from "react";
import { useNavigate } from "react-router-dom";

function Savedcities() {
  const navigate = useNavigate();

  const cities = [
    { name: "Chennai", img: "/chennai.png" },
    { name: "Coimbatore", img: "/coimbatore.png" },
    { name: "Madurai", img: "/madurai.png" },
    { name: "Bengalore", img: "/banglore.png" },
    { name: "Hyderabad", img: "/hyderabad.png" },
    { name: "Mumbai", img: "/mumbai.png" },
    { name: "Delhi", img: "/delhi.png" },
    { name: "Kolkata", img: "/kolkatta.png" },
    { name: "Pune", img: "/pune.png" },
    { name: "Jaipur", img: "/jaipur.png" },
  ];

  const handleCityClick = (city) => {
    navigate(`/weather?city=${city}`);
  };

  return (
    <div className="max-w-5xl mx-auto mt-6 p-4">
      <h2 className="text-3xl font-bold text-center mb-6">
        Popular Cities
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
        {cities.map((city) => (
          <div
            key={city.name}
            onClick={() => handleCityClick(city.name)}
            className="h-48 rounded-xl shadow-lg cursor-pointer bg-cover bg-center relative hover:scale-105 transition"
            style={{ backgroundImage: `url(${city.img})` }}
          >
            <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center">
              <h2 className="text-white text-2xl font-bold">
                {city.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Savedcities;

