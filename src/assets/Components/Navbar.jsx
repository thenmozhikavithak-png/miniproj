import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
    <nav className="bg-blue-400 text-white p-4 flex justify-between items-center">
      <h1 className="text-3xl font-bold">🌤️ Weather & Travel</h1>

      <div className="flex gap-6">
         <Link to="/about">Home</Link>
        <Link to="/weather">Weather</Link>
        <Link to="/traveltips">Travel Tips</Link>
        <Link to="/places">cities</Link>        
       
      </div>

      <Link to="/login">
        <button className="bg-blue-600 px-4 py-2 rounded">
          Login
        </button>
      </Link>
    </nav></>
  );
}

export default Navbar;