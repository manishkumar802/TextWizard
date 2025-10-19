import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link

export default function Navbar({ darkMode, onToggleMode, onColorChange }) {
  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
      }`}
    >
      <div className="container-fluid">
        {/* 🔹 App Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          My App
        </Link>

        {/* 🔹 Navbar Toggler (for small screens) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 🔹 Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Left Side Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
          </ul>

          {/* 🔹 Right Side Controls */}
          <div className="d-flex align-items-center gap-3">
            {/* 🎨 Color Switch Buttons */}
            <button
              className="btn btn-danger btn-sm"
              onClick={() => onColorChange("red")}
            >
              🔴 Red
            </button>

            <button
              className="btn btn-success btn-sm"
              onClick={() => onColorChange("green")}
            >
              🟢 Green
            </button>

            <button
              className="btn btn-primary btn-sm"
              onClick={() => onColorChange("blue")}
            >
              🔵 Blue
            </button>

            {/* 🌙 Dark Mode Switch */}
            <div className="form-check form-switch text-nowrap">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="darkModeSwitch"
                onChange={onToggleMode}
                checked={darkMode}
              />
              <label
                className="form-check-label text-nowrap"
                htmlFor="darkModeSwitch"
              >
                {darkMode ? "Dark" : "Light"}
              </label>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
