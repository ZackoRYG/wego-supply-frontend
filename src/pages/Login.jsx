import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';

import '../styles/wego_login.css';

function Login(){
  const backend_url = process.env.REACT_APP_BACKEND_URL;
  const api_route = process.env.API_ROUTE;
  const user_route = process.env.USER_ROUTE;

  // Form variable declaration
  const [loginForm, populateLoginForm] = useState({username:'', password:''});
  const [user, setUser] = useState();
  const navigate = useNavigate();
  
  const errorMsg = document.querySelector('#loginFailText');

  // Toggles password visibility when eye icon is clicked.
  const togglePassword = (e) => {
    const password = document.querySelector('#password');
    const toggleIcon = document.querySelector('#togglePasswordVisibility');
    // toggle type attribute
    const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
    password.setAttribute('type', type);
    // toggle eye slash icon
    toggleIcon.classList.toggle('fa-eye');
    toggleIcon.classList.toggle('fa-eye-slash');
  }

  // Populates loginForm constant
  // with values entered by user
  const handleFormInput = (e) => {
    const {name, value} = e.target;
    populateLoginForm({...loginForm, [name]:value})
  }

  // Do API call to flask
  // with form info
  const handleLoginFormSubmit = async(e) =>{

    e.preventDefault()

    // define form json
    let loginFormJSON = JSON.stringify({
      username: loginForm.username,
      password: loginForm.password
    })

    // not sure if await is necesary 
    let res = await fetch(`${backend_url}${api_route}${user_route}/user-login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: loginFormJSON
    })
    if (!res.ok) { // API was not called successfully
      throw new Error('Network response was not ok');
    }
    
    try {
        let returnJSON = await res.json();
        console.log(returnJSON);
    
        let status = returnJSON.status;
        console.log("Status is:", status);
    
        if (status == "success") {
          localStorage.setItem("supplyUser", JSON.parse(loginFormJSON).username);
          setUser(localStorage.getItem("supplyUser"));
          console.log("User logged in: ", JSON.parse(loginFormJSON).username);
          navigate("/");
        } else {
            errorMsg.classList.remove('d-none');
        }
    } catch (error) {
        console.error('Error parsing JSON:', error);
    }
  }

  return (
    <div id="loginPage">
      <Navbar />

      {/* Login Box */}
      <div className="h-100 d-flex align-items-center justify-content-center">
        <div id="loginBox" className="card p-4">
          <form method="POST" name="LoginForm" onSubmit={handleLoginFormSubmit}>
            <h1>Log In</h1>
            <div className="container">
              <div className="username">
                <label htmlFor="username" className="textInForm">
                  <b>Username:</b>
                </label>
                <input
                  type="text"
                  placeholder="UserName123"
                  id="username"
                  name="username"
                  pattern="[a-zA-Z0-9_]{3,20}"
                  title="Username must be between 3 to 20 characters long, and contain only letters, numbers, and underscores"
                  required=""
                  value={loginForm.username}
                  onChange={handleFormInput}
                />
              </div>
              <div className="password">
                <label htmlFor="password" className="textInForm">
                  <b>Password:</b>
                </label>
                <input
                  type="password"
                  placeholder="*********"
                  id="password"
                  name="password"
                  pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&])(?!.*[';\\ *]).{8,}$"
                  title="Password must be at least 8 characters long, contain at least one digit, one uppercase letter, one lowercase letter, and one special character (!@#$%^&*)"
                  required=""
                  value={loginForm.password}
                  onChange={handleFormInput}
                />
                <i className="far fa-eye" id="togglePasswordVisibility" onClick={togglePassword} />
              </div>
              <button id="loginButton" className="btn btn-primary">
                Log In
              </button>
              <p id="loginFailText" className="d-none">Username or password was incorrect, please try again.</p>
              <p id="signUpText">
                Don't have an account?
                <Link to="/sign-up" id="signUpButton" className="btn btn-primary" type="button">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

