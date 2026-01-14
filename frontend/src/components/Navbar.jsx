import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#8e24aa",
    padding: "10px 20px",
    color: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  };

  const titleStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold"
  };

  const buttonContainer = {
    display: "flex",
    gap: "10px"
  };

  const buttonStyle = {
    backgroundColor: "white",
    color: "#8e24aa",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    fontSize: "1.2rem",
    cursor: "pointer",
    transition: "transform 0.2s"
  };

  const handleHover = (e) => {
    e.target.style.transform = "scale(1.2)";
  };

  const handleOut = (e) => {
    e.target.style.transform = "scale(1)";
  };

  return (
    <nav style={navStyle}>
      <div style={titleStyle}>EmployeeApp</div>
      <div style={buttonContainer}>
        <Link to="/">
          <button
            style={buttonStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleOut}
            title="Home"
          >
            🏠
          </button>
        </Link>
        <Link to="/add">
          <button
            style={buttonStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleOut}
            title="Add"
          >
            ➕
          </button>
        </Link>
        
      </div>
    </nav>
  );
};

export default Navbar;
