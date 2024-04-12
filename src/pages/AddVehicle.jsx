import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';

import '../styles/wego_add_vehicle.css';

function AddVehicle(){
  const backend_url = process.env.REACT_APP_BACKEND_URL;
  const api_route = process.env.API_ROUTE;
  const user_route = process.env.USER_ROUTE;

  // Form variable declaration

  // const [vehicleForm, populateVehicleForm] = useState({});
  // const [user, setUser] = useState();
  // const navigate = useNavigate();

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
  // const handleFormInput = (e) => {
  //   const {name, value} = e.target;
  //   populateVehicleForm({...addVehicleForm, [name]:value})
  // }

  // Do API call to flask
  // with form info
  const handleVehicleFormSubmit = async(e) =>{

    e.preventDefault()

    // // define form json
    // let loginFormJSON = JSON.stringify({
    //   username: loginForm.username,
    //   password: loginForm.password
    // })

    // // not sure if await is necesary 
    // let res = await fetch(`${backend_url}${api_route}${user_route}/user-login`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json'
    //   },
    //   body: loginFormJSON
    // })
    // if (!res.ok) { // API was not called successfully
    //   throw new Error('Network response was not ok');
    // }
    
    // try {
    //     let returnJSON = await res.json();
    //     console.log(returnJSON);
    
    //     let status = returnJSON.status;
    //     console.log("Status is:", status);
    
    //     if (status == "success") {
    //       localStorage.setItem("supplyUser", JSON.parse(loginFormJSON).username);
    //       setUser(localStorage.getItem("supplyUser"));
    //       console.log("User logged in: ", JSON.parse(loginFormJSON).username);
    //       navigate("/");
    //     } else {
    //         errorMsg.classList.remove('d-none');
    //     }
    // } catch (error) {
    //     console.error('Error parsing JSON:', error);
    // }
  }

  return (
    <div id="addVehiclePage">
      <Navbar />

      {/* Login Box */}
      <div className="h-100 d-flex align-items-center justify-content-center">
        <div id="addVehicleBox" className="card p-4">
          <form method="POST" name="addVehicleForm" onSubmit={handleVehicleFormSubmit}>
            <h1>Add Vehicle</h1>
            <div className="container">
              <button id="addVehicleButton" className="btn btn-primary w-100 mx-auto">
                Register Vehicle
              </button>
              <p id="vehicleAddFailText" className="d-none">Something went wrong, please try again.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddVehicle;

