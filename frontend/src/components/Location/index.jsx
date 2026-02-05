 import { useState, useEffect } from "react";
import "./index.css";
import ThreaterName from "../ThreaterName";

const Location = () => {
  const [location, setLocation] = useState("Select");

  const locations = [
    "Select",
    "Hyderabad",
    "Bangalore",
    "Chennai",
    "Delhi",
    "Mumbai",
    "Pune",
  ];

  useEffect(() => {}, [location]);

  return (
    <div className="location-container">
      <h2 className="heading">🎥 Welcome to MovieTime!</h2>
      <p className="subtext">
        Experience movies like never before — select your city to explore
        theatres, showtimes, and exclusive screenings 🍿
      </p>

      <select
        className="location-select"
        value={location}
        onChange={(event) => setLocation(event.target.value)}
      >
        {locations.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>

      {location === "Select" ? (
        <div className="intro-section">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4072/4072373.png"
            alt="movie illustration"
            className="intro-image"
          />
          <p className="intro-text">
            Pick your city to start your movie journey — your seat awaits! 🎟️
          </p>
        </div>
      ) : (
        <div className="result-section">
          <p className="selected-text">
            You’re now exploring theatres in{" "}
            <span className="highlight">{location}</span> 🌆
          </p>
          <ThreaterName location={location} />
        </div>
      )}
    </div>
  );
};

export default Location;
