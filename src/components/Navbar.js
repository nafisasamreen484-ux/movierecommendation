import React from "react";
import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {

  const toggleDark = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);
  };

  return (
    <nav>

      <h2>FilmOrbit 🎬</h2>

      <Link to="/">Home</Link>
      <Link to="/favorites">Favorites</Link>

      <button onClick={toggleDark}>
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>

    </nav>
  );
}

export default Navbar;