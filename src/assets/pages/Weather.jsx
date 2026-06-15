import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Weathercard from "../Components/Weathercard";

function Weather() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  const city = searchParams.get("city") || "Chennai";

  return <Weathercard city={city} setSearchParams={setSearchParams} />;
}

export default Weather