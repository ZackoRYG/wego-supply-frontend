import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import FleetPanel from '../components/FleetPanel.jsx';
import OptionsPanel from '../components/OptionsPanel.jsx';
import Map from '../components/Map.jsx';

import '../styles/wego_dashboard.css';

function Dashboard(){

    const backend_url = process.env.REACT_APP_BACKEND_URL;
    const api_route = process.env.API_ROUTE;
    const data_route = process.env.DATA_ROUTE;

    const [vehiclesData, setVehiclesData] = useState([]);
    const [loading, setLoading] = useState(true); // Add loading state

    const getAllVehicleRoute = async() =>{
  
        
        // not sure if await is necesary 
        let res = await fetch(`${backend_url}${api_route}${data_route}/get-all-vehicles`, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
        })
        if (!res.ok) { // API was not called successfully
          throw new Error('Network response was not ok');
          setLoading(false);
        }
        else{
            let data = await res.json()
            setVehiclesData(data)
            setLoading(false)
        }

    }

    useEffect(() => {
        const interval = setInterval(() => {

          console.log('Logs every 2 seconds');

          getAllVehicleRoute();

        }, 2000);
      
        return () => clearInterval(interval); // This represents the unmount function
      });

    console.log("TestL: " + vehiclesData)

    if (loading) {
        return <div>Loading...</div>; // Render loading indicator while data is being fetched
    }

    return(
        <div id="dashboard">
            <Navbar/>
            <div className="row mx-0">
                <div id="sidebarHolder" className="col-3">
                    <FleetPanel vehiclesData={vehiclesData}/>
                </div>
                <div id="opsMapHolder" className="col-9">
                    <div className="row mx-0">
                        <div className="col-2 px-0">
                            <OptionsPanel/>
                        </div>
                        <div className="col-10 px-0">
                            <Map vehiclesData={vehiclesData}/>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    );
}

export default Dashboard;