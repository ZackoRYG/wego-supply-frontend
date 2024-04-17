import React, { Component, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import 'https://kit.fontawesome.com/3756958fb0.js';
import 'mapbox-gl/dist/mapbox-gl.css';

// import SkinnyDashboard from './pages/SkinnyDashboard.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SignUp from './pages/SignUp.jsx';
import Login from './pages/Login.jsx';
import AddVehicle from './pages/AddVehicle.jsx';

import './styles/wego_theme.css';

class App extends Component {
  render() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Dashboard />}
                ></Route>
                <Route
                    path="/login"
                    element={<Login />}
                ></Route>
                <Route
                    path="/sign-up"
                    element={<SignUp />}
                ></Route>
                <Route
                    path="/add-vehicle"
                    element={<AddVehicle />}
                ></Route>
            </Routes>
        </BrowserRouter>
    );
  }
}

export default App
