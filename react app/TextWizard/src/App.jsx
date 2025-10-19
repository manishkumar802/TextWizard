import { useState } from "react";
import "./App.css";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import Alert from "./components/Alert";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  // ✅ State for dark/light mode
  const [darkMode, setDarkMode] = useState(false);

  // ✅ State for theme color (red, green, blue, etc.)
  const [color, setColor] = useState("primary");

  // ✅ State for alert message
  const [alert, setAlert] = useState(null);

  // ✅ Function to show alert for 2 seconds
  const showAlert = (msg, type) => {
    setAlert({ msg, type });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  // ✅ Function to toggle dark/light mode
  const toggleMode = () => {
    setDarkMode((prev) => !prev);
    showAlert(
      !darkMode ? "🌙 Dark Mode Enabled" : "☀️ Light Mode Enabled",
      "success"
    );
  };

  // ✅ Function to change theme color (red/green/blue)
  const changeColor = (newColor) => {
    setColor(newColor);
    showAlert(`${newColor.toUpperCase()} theme activated!`, "success");
  };

  // ✅ Determine background classes dynamically
  const getBackgroundClasses = () => {
    if (darkMode) return "bg-dark text-light";
    switch (color) {
      case "red":
        return "bg-danger text-light";
      case "green":
        return "bg-success text-light";
      case "blue":
        return "bg-primary text-light";
      default:
        return "bg-light text-dark";
    }
  };

  return (
    <Router>
      {/* Main container with dynamic background */}
      <div className={`${getBackgroundClasses()} min-vh-100`}>
        {/* Navbar with dark mode + color control */}
        <Navbar
          darkMode={darkMode}
          onToggleMode={toggleMode}
          onColorChange={changeColor}
        />

        {/* Alert box */}
        <Alert alert={alert} />

        {/* Page Content */}
        <div className="container my-4">
          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <TextForm
                  heading="Enter text to analyze below"
                  darkMode={darkMode}
                />
              }
            />

            {/* About Page */}
            <Route path="/about" element={<About darkMode={darkMode} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
