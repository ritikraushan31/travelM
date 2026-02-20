import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to TravelWithMe 🌍</h1>
      <p>Explore amazing tourist places across different cities.</p>

      <div className="scroll-content">
        <div className="card">Varanasi - Kashi Vishwanath Temple</div>
        <div className="card">Delhi - India Gate</div>
        <div className="card">Agra - Taj Mahal</div>
        <div className="card">Jaipur - Hawa Mahal</div>
        <div className="card">Mumbai - Gateway of India</div>
        <div className="card">Goa - Baga Beach</div>
      </div>
    </div>
  );
}

export default Home;
