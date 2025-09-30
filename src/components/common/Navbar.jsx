import React from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks";

const Navbar = () => {
  return (
    <nav>
      {navLinks.map((item) => (
        <NavLink
          key={item.id}
          to={item.link}
          className={({ isActive }) =>
            `px-3 py-2 rounded ${
              isActive ? "text-primary font-bold": "text-gray-700 transition-all hover:text-primary"
            }`
          }
        >
          {item?.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;
