import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';
import VehicleSidebar from '../components/VehicleSidebar.jsx';
import OptionsPanel from '../components/OptionsPanel.jsx';
import Map from '../components/Map.jsx';

import '../styles/wego_dashboard.css';

function Dashboard(){

    return(
        <div id="dashboard">
            <Navbar/>
            <div class="row">
                <VehicleSidebar/>
                <div class="col-9" style="background-color: grey; min-height: 500px;">
                    <div class="row">
                        <OptionsPanel/>
                        <Map/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;