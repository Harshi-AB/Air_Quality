import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddCity from "./components/AddCity";
import CityList from "./components/CityList";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddCity />} />
        <Route path="/cities" element={<CityList />} />
      </Routes>
    </Router>
  );
}

export default App;
