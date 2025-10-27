/*import React, { useState } from "react";
import { addCity } from "../services/api";
import { useNavigate } from "react-router-dom";

const AddCity = () => {
  const [city, setCity] = useState("");
  const [aqi, setAqi] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!city || !aqi) {
      alert("Please fill in all fields");
      return;
    }

   
    const newCity = {
      city,
      aqi: parseFloat(aqi),
      lastUpdated: new Date().toISOString(),
    };

    try {
      console.log("Sending to backend:", newCity);
      const response = await addCity(newCity);
      console.log("Added successfully:", response.data);

      alert("City added successfully!");
      navigate("/cities");
    } catch (error) {
      console.error("Error adding city:", error);
      alert("Failed to add city. Check console for details.");
    }
  };

  return (
    <div className="add-city-container">
      <div className="add-city-card shadow-sm">
        <h5 className="fw-bold mb-4">Add City AQI</h5>

        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">City Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Air Quality Index (AQI)
            </label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter AQI value"
              value={aqi}
              onChange={(e) => setAqi(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-blue-tile">
            Add City
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCity;*/

import React, { useState } from "react";
import { addCity } from "../services/api";
import { useNavigate } from "react-router-dom";

const AddCity = () => {
  const [city, setCity] = useState("");
  const [aqi, setAqi] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city || !aqi) {
      alert("Please fill in all fields");
      return;
    }

    const newCity = {
      city,
      aqi: parseFloat(aqi),
      lastUpdated: new Date().toISOString(),
    };

    try {
      await addCity(newCity);
      alert("City added successfully!");
      navigate("/cities");
    } catch (error) {
      console.error("Error adding city:", error);
      alert("Failed to add city. Check console for details.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        minHeight: "10vh",
        backgroundColor: "#f0f2f5",
        paddingTop: "60px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px 90px",
          borderRadius: "12px",
          boxShadow: "0px 6px 16px rgba(0,0,0,0.15)",
          width: "360px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "2rem",
            fontWeight: "bold",
            color: "#000",
          }}
        >
          Add City AQI
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "10px",
                fontWeight: "600",
                color: "#333",
              }}
            >
              City Name
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
              style={{
                width: "100%",
                padding: "12px 14px",
                fontSize: "1rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginBottom: "0",
              }}
            />
          </div>


          <div style={{ marginBottom: "30px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "10px",
                fontWeight: "600",
                color: "#333",
              }}
            >
              Air Quality Index (AQI)
            </label>
            <input
              type="number"
              value={aqi}
              onChange={(e) => setAqi(e.target.value)}
              placeholder="Enter AQI value"
              style={{
                width: "100%",
                padding: "12px 14px",
                fontSize: "1rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#007bff",
              color: "white",
              cursor: "pointer",
            }}
          >
            Add City
          </button>
           <button
          type="button" 
          onClick={() => navigate("/")} 
          style={{
         width: "100%",
         padding: "12px",
         fontSize: "1rem",
         fontWeight: "600",
         borderRadius: "8px",
         border: "none",
         backgroundColor: "grey",
         color: "white",
         cursor: "pointer",
         marginTop: "10px",
  }}
>
  Back to Dashboard
</button>

        </form>
      </div>
    </div>
  );
};

export default AddCity;

