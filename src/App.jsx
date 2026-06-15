import './App.css';
import React from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Login from './assets/pages/Login';
import Signup from './assets/pages/Signup';
import About from './assets/Components/About';
import TravelTips from './assets/Components/TravelTips';
import Weathercard from './assets/Components/Weathercard';
import Savedcities from './assets/Components/Savedcities';
import RootLayout from './assets/Layout/RootLayout';
import Weather from './assets/pages/Weather';
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Login />
      },

      {
        path: "login",
        element: <Login />
      },
      {
        path: "signup",
        element: <Signup />
      },

      {
        path: "weather",
        element: <Weather />
      },

      {
        path: "traveltips",
        element: <TravelTips />
      },

      {
        path: "about",
        element: <About />
      },

      {
        path: "places",
        element: <Savedcities />
      }
    ],
  },
]);

function App() {
  return(
  
   <RouterProvider router={router} />);
    
}

export default App;