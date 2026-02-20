import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">TravelWithMe</div>

      <div className="nav-links">
        <button>Home</button>
        <button>Login</button>
        <button>About</button>
      </div>
    </nav>
  );
}

export default Navbar;
