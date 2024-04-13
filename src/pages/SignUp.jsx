import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';

import '../styles/wego_signup.css';

function SignUp(){
    const backend_url = process.env.REACT_APP_BACKEND_URL;
    const api_route = process.env.API_ROUTE;
    const user_route = process.env.USER_ROUTE;

    // Form variable declaration
    const [signupForm, populateSignupForm] = useState({username:'', password:'', passwordConf:''});
    const [user, setUser] = useState();
    const navigate = useNavigate();

    const passwordMismatchMsg = document.querySelector('#passwordMismatchText');
    const usernameExistsMsg = document.querySelector('#usernameExistsText');

    // Toggles password visibility when eye icon is clicked.
    const togglePasswordMain = (e) => {
        const passwordMain = document.querySelector('#password');
        const toggleIconMain = document.querySelector('#togglePasswordSignUpMain');
        // toggle type attribute
        const type = passwordMain.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordMain.setAttribute('type', type);
        // toggle eye slash icon
        toggleIconMain.classList.toggle('fa-eye');
        toggleIconMain.classList.toggle('fa-eye-slash');
    }
    const togglePasswordConf = (e) => {
        const passwordConf = document.querySelector('#passwordConf');
        const toggleIconConf = document.querySelector('#togglePasswordSignUpConf');
        // toggle type attribute
        const type = passwordConf.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordConf.setAttribute('type', type);
        // toggle eye slash icon
        toggleIconConf.classList.toggle('fa-eye');
        toggleIconConf.classList.toggle('fa-eye-slash');
    }

    // Populates signupForm constant
    // with values entered by user
    const handleFormInput = (e) => {
        const {name, value} = e.target;
        populateSignupForm({...signupForm, [name]:value})
    }

    // Do API call to flask
    // with form info
    const handleSignUpFormSubmit = async(e) =>{

        e.preventDefault()

        if (signupForm.password == signupForm.passwordConf){
            // define form json
            let signupFormJSON = JSON.stringify({
                username: signupForm.username,
                password: signupForm.password
            })
    
            // not sure if await is necesary 
            let res = await fetch(`https://team-21.supply.seuswe.rocks${api_route}${user_route}/user-signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: signupFormJSON,
            credentials: 'include'
            })
            if (!res.ok) { // API was not called successfully
                throw new Error('Network response was not ok');
            }
            
            try {
                let signupJSON = await res.json();
                console.log(signupJSON);
            
                let status = signupJSON.status;
                console.log("Status is:", status);
            
                if (status === "success") {
                    localStorage.setItem("supplyUser", JSON.parse(signupFormJSON).username);
                    setUser(localStorage.getItem("supplyUser"));
                    console.log("User logged in: ", JSON.parse(signupFormJSON).username);
                    navigate("/");
                } else {
                    usernameExistsMsg.classList.remove('d-none');
                }
            } catch (error) {
                console.error('Error parsing JSON:', error);
            }

            // .then(response => {
            //     if (!response.ok) { // API was not called successfully
            //         throw new Error('Network response was not ok');
            //     }
            //     else {
            //         let signupJSON = response.json();
            //         console.log("WE GOT THE JSON PROPERLY");
            //         console.log(signupJSON);

            //         let status = signupJSON.status;
            //         console.log("Status is:", status);

            //         if (status == "success") { // Sign-up suceeded
            //             // store the token and user in localStorage
            //             localStorage.setItem('user', signupJSON.username);
            //             setUser({ username: data.username });
            //             console.log("User logged in: ", signupJSON.username);
            //             // Navigate to homepage.
            //             navigate("/");
            //         }
            //         else { // Sign-up failed
            //             usernameExistsMsg.classList.remove('d-none');
            //         }
            //     }
            // })
            // .catch(error => {
            //     console.error('There was a problem with your fetch operation:', error);
            // });
        }
        else {
            passwordMismatchMsg.classList.remove('d-none');
        }
    }

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    return (
        <div id="signupPage">
            <Navbar />
            {/* Signup Box */}
            <div className="h-100 d-flex align-items-center justify-content-center">
                <div id="signupBox" className="card p-4">
                    <form method="POST" name="SignUpForm" onSubmit={handleSignUpFormSubmit}>
                    <h1>Sign Up</h1>
                    <div className="container">
                        {/* Username */}
                        <div className="signupFormContainer">
                            <label htmlFor="username" className="inputLabel">
                                <b>Username:</b>
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                className="textInput"
                                placeholder="Username123"
                                pattern="^[a-zA-Z0-9_]{3,20}$"
                                title="Username must be between 3 to 20 characters long, and contain only letters, numbers, and underscores"
                                autoComplete="username"
                                required=""
                                value={signupForm.username}
                                onChange={handleFormInput}
                            />
                        </div>

                        {/* Passwords */}
                        <div className="signupFormContainer">
                            <label htmlFor="password" className="inputLabel">
                                <b>Password:</b>
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className="textInput"
                                placeholder="Enter password"
                                pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&])(?!.*[';\\ *]).{8,}$"
                                title="Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one special character (!@#$%^&)"
                                autoComplete="new-password"
                                required=""
                                value={signupForm.password}
                                onChange={handleFormInput}
                            />
                            <i id="togglePasswordSignUpMain" className="far fa-eye" onClick={togglePasswordMain} />
                        </div>
                        <div className="signupFormContainer">
                            <label htmlFor="passwordConf" className="inputLabel">
                                <b>Confirm Password:</b>
                            </label>
                            <input
                                type="password"
                                id="passwordConf"
                                name="passwordConf"
                                className="textInput"
                                placeholder="Confirm password"
                                pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&])(?!.*[';\\ *]).{8,}$"
                                title="Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one special character (!@#$%^&)"
                                autoComplete="new-password"
                                required=""
                                value={signupForm.passwordConf}
                                onChange={handleFormInput}
                            />
                            <i id="togglePasswordSignUpConf" className="far fa-eye" onClick={togglePasswordConf} />
                        </div>

                        {/* Buttons + Text */}
                        <button id="signUp" type="submit" className="btn btn-primary">
                            Sign Up
                        </button>
                        <p id="passwordMismatchText" className="d-none">Passwords do not match, please try again.</p>
                        <p id="usernameExistsText" className="d-none">That username already exists, please try again.</p>
                        <p id="signUpText">
                            Already have an account?
                            <Link to="/login" id="loginButton" className="btn btn-primary" type="button">
                            Login
                            </Link>
                        </p>
                    </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default SignUp;

