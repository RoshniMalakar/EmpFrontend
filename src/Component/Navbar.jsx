import React from "react";
import { Link } from "react-router-dom";
import '../Style/Navbar.css'

function Navbar({ changetheme }) {
  return (
    <div className="navbar">
      <div>
        <Link to="/employee" className="link">
          Employee Detail
        </Link>
      </div>
      <div>
        <label htmlFor="dark">Darkmode: </label>
        <input type="checkbox" id="dark" onChange={() => changetheme("dark")} />
      </div>
    </div>
  );
}

export default Navbar;
