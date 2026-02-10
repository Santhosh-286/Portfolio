import React from "react";
import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

export default function App() {
  return (
    <>
      <header>
        <div className="navbar">
          <div className="name">
            <h1>SANTHOSH</h1>
          </div>
          <div className="menu">
            <ul className="sidebar">
              <li>Home</li>
              <li>About</li>
              <li>Skills</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
            <ul className="mainbar">
              <li>Home</li>
              <li>About</li>
              <li>Skills</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="hire">
            <button>Hire Me</button>
          </div>
          <div className="bar-menu" id="open">
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>
      </header>
    </>
  );
}
