
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink to="/" className="text-white text-lg font-bold">Invoice App</NavLink>
        <div className="flex space-x-4">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-400" : "text-white"}>Dashboard</NavLink>
          <NavLink to="/taxes" className={({ isActive }) => isActive ? "text-yellow-400" : "text-white"}>Taxes</NavLink>
          <NavLink to="/tax-groups" className={({ isActive }) => isActive ? "text-yellow-400" : "text-white"}>Tax Groups</NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? "text-yellow-400" : "text-white"}>Products</NavLink>
          <NavLink to="/invoice" className={({ isActive }) => isActive ? "text-yellow-400" : "text-white"}>Invoice</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
