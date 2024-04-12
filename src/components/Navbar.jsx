import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import '../styles/wego_navbar.css';

import logo from '../assets/WeGoLogo.svg';

function Navbar() { 
  const [user, setUser] = useState();

  useEffect(() => {
    const loggedInUser = localStorage.getItem("supplyUser");
    if (loggedInUser != "undefined" && loggedInUser != "null") {
      setUser(loggedInUser);
    }
  }, []);

  const handleLogout = () => {
    setUser();
    localStorage.removeItem("supplyUser");
    console.log("Logged out: ", user);
  };

  return (
    <nav className="navbar primary">
      <div className="container-fluid row" style={{ width: "100%", margin: 0 }}>
        <div className="col-2">
          <Link to="/">
            <img
              className="navbar-brand logo"
              src={logo}
              alt="WeGo_Logo"
            />
          </Link>
        </div>
        <div className="col-8">
          <Link to="/add-vehicle" className="navbar-btn" style={{ marginLeft: "auto" }}>Add Vehicle</Link>
          {/* <form className="d-flex">
            <input className="searchbar" type="text" placeholder="Search" />
            <button className="navbar-btn" type="button">
              Search
            </button>
          </form> */}
        </div>
        <div className="col-2 d-flex">
          {user ? (
            
            <div id="userDisplay" className="dropdown" style={{ marginLeft: "auto" }}>
              <a className="navbar-btn dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown">
                {user}
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="#">Settings</a></li>
                <li><Link to="/" refresh="true" id="logout" onClick={handleLogout} className="dropdown-item">Logout</Link></li>
              </ul>
            </div>

            ) : (
            
            <Link to="/login" className="navbar-btn" style={{ marginLeft: "auto" }}>Login</Link>

          )}
        </div>
      </div>
    </nav>
  );
}
export default Navbar;