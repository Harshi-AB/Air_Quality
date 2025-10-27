import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar-box shadow-sm">
      <h3 className="fw-bold mb-2">Air Quality Monitor</h3>
      <ul className="navbar-links">
        <li>
          <NavLink
            to="/cities"
            className={({ isActive }) =>
              isActive ? "nav-active" : "nav-inactive"
            }
          >
            All Cities
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/add"
            className={({ isActive }) =>
              isActive ? "nav-active" : "nav-inactive"
            }
          >
            Add City
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
