import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="navbar">
        <div className="logo">LOGO</div>
        <div className="menu">
          <a href="#">Home</a>
          <a href="#">Work</a>
        </div>
      </div>

      <div className="content">
        <div className="image-box">
          <img src="https://via.placeholder.com/120x150" alt="ABES" />
        </div>

        <div className="text">
          <h1>ABES</h1>
          <h2>College</h2>
          <p>ABES Engineering College layout demo using React.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
