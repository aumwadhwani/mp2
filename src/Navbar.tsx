import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : undefined)}>
                Pokedex
            </NavLink>
            <NavLink to="/gallery" className={({ isActive }) => (isActive ? "active" : undefined)}>
                Gallery
            </NavLink>
        </nav>
    )
}
