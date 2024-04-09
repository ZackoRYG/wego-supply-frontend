import React, { Component, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'https://kit.fontawesome.com/3756958fb0.js';

import SkinnyDashboard from './pages/SkinnyDashboard.jsx';
// import Dashboard from './pages/Dashboard.jsx';
import SignUp from './pages/SignUp.jsx';
import Login from './pages/Login.jsx';

import './styles/wego_theme.css';

class App extends Component {
  render() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<SkinnyDashboard />}
                ></Route>
                <Route
                    path="/login"
                    element={<Login />}
                ></Route>
                <Route
                    path="/sign-up"
                    element={<SignUp />}
                ></Route>
            </Routes>
        </BrowserRouter>
    );
  }
}

export default App
