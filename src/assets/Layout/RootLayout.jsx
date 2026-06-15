import React from "react";
import { Outlet, Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
function RootLayout() {
  return (
    <div>
     
       <Navbar />

      <main>
        <Outlet />
      </main>
        <Footer />
<div style={{ color: "red" }}>FOOTER TEST</div>
    </div>
  );
}

export default RootLayout;