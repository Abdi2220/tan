import React from "react";
import { NavLink } from "react-router";
import { useState } from "react";

const NavBar = () => {

    const [isModalOpen, setModalOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md flex items-center justify-between px-4">
    <ul className="flex gap-8 text-lg font-serif font-semibold text-gray-800 py-4">
      <li>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "text-green-700 border-b-2 border-green-700" : "hover:text-green-700 transition"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-green-700 border-b-2 border-green-700" : "hover:text-green-700 transition"
          }
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-green-700 border-b-2 border-green-700" : "hover:text-green-700 transition"
          }
        >
          Kontakt
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/news"
          className={({ isActive }) =>
            isActive ? "text-green-700 border-b-2 border-green-700" : "hover:text-green-700 transition"
          }
        >
          News
        </NavLink>
      </li>
    </ul>

   

   
  </nav>
  )
}

export default NavBar