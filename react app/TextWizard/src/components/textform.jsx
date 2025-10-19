import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");
  const [color, setColor] = useState("black");
  const [emails, setEmails] = useState([]);
  const [numbers, setNumbers] = useState([]);

  // 🔠 Convert text to uppercase
  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  // 🔡 Convert text to lowercase
  const handleLowerClick = () => {
    setText(text.toLowerCase());
  };

  // 🧹 Clear all text and extracted data
  const handleClearClick = () => {
    setText("");
    setEmails([]);
    setNumbers([]);
  };

  // 🎨 Toggle text color (black ↔ blue)
  const handleColorChange = () => {
    const newColor = color === "black" ? "blue" : "black";
    setColor(newColor);
  };

  // 📧 Extract email and numbers
  const handleExtractClick = () => {
    if (text.trim() === "") {
      alert("⚠️ Please enter some text first!");
      return;
    }

    const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;
    const numberPattern = /\b\d{10,}\b/g; // Detect 10+ digit numbers

    const foundEmails = text.match(emailPattern) || [];
    const foundNumbers = text.match(numberPattern) || [];

    setEmails(foundEmails);
    setNumbers(foundNumbers);
  };

  // 🗣️ Text-to-speech
  const speak = () => {
    if (text.trim() === "") {
      alert("⚠️ Please enter some text to speak!");
      return;
    }
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
  };

  // ⌨️ Handle typing in textarea
  const handleOnChange = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      <div className="container my-3">
        <h1>{props.heading}</h1>

        {/* 📝 Textarea Input */}
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          rows="5"
          style={{ color: color }}
          placeholder="Enter text containing emails or numbers..."
        />

        {/* 🔘 BUTTON SECTION */}
        <div className="mt-3 d-flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={handleUpClick}>
            Upper Case
          </button>

          <button type="button" onClick={speak} className="btn btn-warning">
            Speak
          </button>

          <button type="button" className="btn btn-primary" onClick={handleLowerClick}>
            Lower Case
          </button>

          <button type="button" className="btn btn-success" onClick={handleColorChange}>
            Change Color
          </button>

          <button type="button" className="btn btn-warning" onClick={handleExtractClick}>
            Extract Email & Numbers
          </button>

          <button type="button" className="btn btn-danger" onClick={handleClearClick}>
            Clear Text
          </button>
        </div>

        {/* 📦 RESULT BOX SECTION */}
        <div className="mt-4">
          <h3>💌 Extracted Emails</h3>

          {/* ✅ CHANGED BELOW: dynamic dark/light background */}
          <div
            className={`border rounded p-3 ${
              props.darkMode ? "bg-dark text-light" : "bg-light text-dark"
            }`}
            style={{ minHeight: "80px" }}
          >
            {emails.length > 0 ? (
              <ul>
                {/* ✅ CHANGED BELOW: email text color blue for visibility */}
                {emails.map((email, index) => (
                  <li key={index}>
                    <span style={{ color: "skyblue", fontWeight: "bold" }}>{email}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No emails found.</p>
            )}
          </div>

          <h3 className="mt-3">🔢 Extracted Numbers</h3>

          {/* ✅ CHANGED BELOW: same dark/light fix and green highlight */}
          <div
            className={`border rounded p-3 ${
              props.darkMode ? "bg-dark text-light" : "bg-light text-dark"
            }`}
            style={{ minHeight: "80px" }}
          >
            {numbers.length > 0 ? (
              <ul>
                {numbers.map((num, index) => (
                  <li key={index}>
                    <span style={{ color: "lightgreen", fontWeight: "bold" }}>{num}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No numbers found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
