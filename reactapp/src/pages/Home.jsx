/*import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCities } from "../services/api";

const Home = () => {
  const [cities, setCities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = async () => {
    try {
      const response = await getAllCities();
      setCities(response.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  const totalCities = cities.length;
  const highestAQI = totalCities > 0 ? Math.max(...cities.map(c => c.aqi)) : 0;
  const lowestAQI = totalCities > 0 ? Math.min(...cities.map(c => c.aqi)) : 0;
  const averageAQI =
    totalCities > 0
      ? (cities.reduce((sum, c) => sum + c.aqi, 0) / totalCities).toFixed(2)
      : 0;

  return (
    <div className="container text-center">
      <h3 className="fw-bold mb-4">Real-Time Air Quality Monitoring</h3>

      <div className="row justify-content-center">
        <div className="col-md-2 m-2 p-3 rounded shadow text-white bg-primary">
          <p className="mb-1 small">Total Cities</p>
          <h5>{totalCities}</h5>
        </div>
        <div className="col-md-2 m-2 p-3 rounded shadow text-white bg-danger">
          <p className="mb-1 small">Highest AQI</p>
          <h5>{highestAQI}</h5>
        </div>
        <div className="col-md-2 m-2 p-3 rounded shadow text-white bg-success">
          <p className="mb-1 small">Lowest AQI</p>
          <h5>{lowestAQI}</h5>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-6 m-3 p-3 rounded shadow text-white bg-warning">
          <p className="mb-1 small">Average AQI</p>
          <h5>{averageAQI}</h5>
        </div>
      </div>

      <div className="d-flex justify-content-center mt-3">
        <button
          onClick={() => navigate("/add")}
          className="btn btn-primary mx-2"
        >
          Add New City
        </button>
        <button
          onClick={() => navigate("/cities")}
          className="btn btn-secondary mx-2"
        >
          View All Cities
        </button>
      </div>
    </div>
  );
};

export default Home;*/

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCities } from "../services/api";
import "../index.css";

const Home = () => {
  const [cities, setCities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = async () => {
    try {
      const response = await getAllCities();
      setCities(response.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  const totalCities = cities.length;
  const highestAQI = totalCities > 0 ? Math.max(...cities.map((c) => c.aqi)) : 0;
  const lowestAQI = totalCities > 0 ? Math.min(...cities.map((c) => c.aqi)) : 0;
  const averageAQI =
    totalCities > 0
      ? (cities.reduce((sum, c) => sum + c.aqi, 0) / totalCities).toFixed(2)
      : 0;

  return (
    <div className="dashboard">
      <h3 className="dashboard-title text-center fw-bold mb-4">
        Real-Time Air Quality Monitoring
      </h3>

      <div className="aqi-box-row">
        <div className="aqi-box bg-blue">
          <p>Total Cities</p>
          <h4>{totalCities}</h4>
        </div>
        <div className="aqi-box bg-red">
          <p>Highest AQI</p>
          <h4>{highestAQI}</h4>
        </div>
        <div className="aqi-box bg-green">
          <p>Lowest AQI</p>
          <h4>{lowestAQI}</h4>
        </div>
      </div>

      <div className="aqi-box-large bg-yellow">
        <p>Average AQI</p>
        <h4>{averageAQI}</h4>
      </div>

      <div className="button-container">
        <button
          onClick={() => navigate("/add")}
          className="btn btn-blue-tile mx-2"
        >
          Add New City
        </button>
        <button
          onClick={() => navigate("/cities")}
          className="btn btn-grey-tile mx-2"
        >
          View All Cities
        </button>
      </div>
    </div>
  );
};

export default Home;
