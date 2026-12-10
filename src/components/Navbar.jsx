import React from "react";
import { NavLink } from "react-router-dom";
import { navigationItems } from "../data/navigation";
import "../styles.css";

const Navbar = () => (
  <nav className="Navbar" aria-label="Main navigation">
    {navigationItems.map(({ label, path }) => (
      <NavLink
        key={path}
        to={path}
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        {label}
      </NavLink>
      
    ))}
    
  </nav>
);

export default Navbar;
