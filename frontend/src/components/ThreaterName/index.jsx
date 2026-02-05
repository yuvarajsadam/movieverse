import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./index.css";

const theaterData = {
  Hyderabad: ["PVR Inorbit", "AMB Cinemas", "INOX GVK One", "Asian M Cube"],
  Bangalore: ["PVR Orion Mall", "INOX Mantri Square", "Cinepolis Binnypet"],
  Chennai: ["SPI Sathyam", "PVR VR Chennai", "INOX Chennai Citi Centre"],
  Delhi: ["PVR Pacific Mall", "Carnival Janakpuri", "INOX Nehru Place"],
  Mumbai: ["PVR Phoenix Mall", "INOX R City", "Cinepolis Andheri"],
  Pune: ["PVR Market City", "E-Square University Road", "INOX Camp"],
};

const ThreaterName = ({ location }) => {
  const navigate = useNavigate();
  const { id } = useParams(); // if you’re passing movie id in URL

  const theaters = theaterData[location] || [];

  const book = (theaterName) => {
    // navigate to seat booking page
  navigate(`/theater/${encodeURIComponent(theaterName)}/${id}`)
  };

  return (
    <div className="theater-container">
      <h3>Theaters in {location}</h3>
      <ul className="theater-list">
        {theaters.map((name) => (
          <button
            key={name}
            className="theater-item m-2"
            onClick={() => book(name)}
          >
            🎬 {name}
          </button>
        ))}
      </ul>
    </div>
  );
};

export default ThreaterName;
