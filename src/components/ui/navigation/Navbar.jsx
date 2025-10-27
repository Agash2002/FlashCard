// Navbar.jsx

import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ Logo }) => {
  return (
    <header className="bg-gray-200 shadow-md">
      <nav className="flex items-center justify-between px-6 md:px-12 py-3">
        {/* Logo Section */}
        <NavLink to="/">
          <img
            src={Logo}
            alt="flashcard-generator-logo"
            style={{ width: "200px", height: "auto" }}
          />
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
