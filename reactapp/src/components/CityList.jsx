

/*import React, { useEffect, useState } from "react";
import { getAllCities, deleteCity } from "../services/api";

const CityList = () => {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = async () => {
    try {
      const response = await getAllCities();
      setCities(response.data);
    } catch (error) {
      console.error("Error loading cities:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this city?");
    if (confirmDelete) {
      try {
        await deleteCity(id);
        loadCities();
      } catch (error) {
        console.error("Error deleting city:", error);
      }
    }
  };

  return (
    <div className="container">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h6 className="mb-0">Air Quality List</h6>
        </div>

        <div className="card-body">
          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>City</th>
                <th>AQI</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>

          
            <tbody>
              {cities.map((city) => (
                <tr key={city.id}>
                  <td>{city.city}</td>
                  <td>{city.aqi}</td>
                 <td>
  {city.lastUpdated
    ? new Date(city.lastUpdated).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "N/A"}
</td>

                  <td>
                    <button
                      onClick={() => handleDelete(city.id)}
                      className="btn btn-sm btn-dark"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CityList;*/

import React, { useEffect, useState } from "react";
import {
  getAllCities,
  getCityByName,
  deleteCity,
  getCitiesSortedByDate,
} from "../services/api";
import { useNavigate } from "react-router-dom";

const CityList = () => {
  const [cities, setCities] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortedAsc, setSortedAsc] = useState(true);
  const navigate = useNavigate();

  // Fetch all cities
  const fetchCities = async () => {
    try {
      const response = await getAllCities();
      setCities(response.data || []);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
      setCities([]);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  // Search handler
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchCities();
      return;
    }
    try {
      const response = await getCityByName(searchTerm.trim());

      let cityData = [];
      if (Array.isArray(response.data)) {
        cityData = response.data;
      } else if (response.data) {
        cityData = [response.data];
      }

      setCities(cityData);
    } catch (error) {
      console.error("Error searching city:", error);
      setCities([]); 
    }
  };

  const handleSort = async () => {
    try {
      const response = await getCitiesSortedByDate();
      const sorted = response.data || [];
      if (!sortedAsc) sorted.reverse();
      setCities(sorted);
      setSortedAsc(!sortedAsc);
    } catch (error) {
      console.error("Error sorting cities:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this city?");
    if (!confirmDelete) return;

    try {
      await deleteCity(id);
      alert("City deleted successfully!");
      fetchCities();
    } catch (error) {
      console.error("Error deleting city:", error);
      alert("Failed to delete city");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", paddingTop: "50px" }}>
      <div
        style={{
          width: "700px",
          backgroundColor: "#f8f9fa",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        }}
      >
 
    
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Air Quality List</h2>
       
        <div style={{ display: "flex", alignItems: "center", marginBottom: "15px", gap: "10px" }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by city name..."
            style={{ flex: 1, padding: "10px", border: "1px solid #ccc", borderRadius: "8px" }}
          />
          <button
            onClick={handleSearch}
            style={{
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Search
          </button>
          <button
            onClick={handleSort}
            style={{
              backgroundColor: "orange",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Sort by Date {sortedAsc ? "↓" : "↑"}
          </button>
        </div>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                fetchCities();
              }}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#6c757d",
                color: "white",
                cursor: "pointer",
              }}
            >
              Back to List
            </button>
          )}
          <button
            onClick={() => navigate("/")}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#17a2b8",
              color: "white",
              cursor: "pointer",
            }}
          >
            Go to Dashboard
          </button>
        </div>
 

        <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "white", borderRadius: "8px" }}>
          <thead>
            <tr>
              <th style={{ borderBottom: "1px solid #ccc", padding: "8px" }}>City Name</th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "8px" }}>AQI</th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "8px" }}>Timestamp</th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "8px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
        
            {cities.length > 0 &&
              cities.map((city) => (
                <tr key={city.id}>
                  <td>{city.city}</td>
                  <td>{city.aqi}</td>
                  <td>
  {city.lastUpdated
    ? new Date(city.lastUpdated).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata", // IST
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "N/A"}
</td>



                  <td>
                    <button
                      onClick={() => handleDelete(city.id)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CityList;