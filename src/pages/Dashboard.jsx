import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import FleetPanel from '../components/FleetPanel.jsx';
import OptionsPanel from '../components/OptionsPanel.jsx';
import Map from '../components/Map.jsx';

import '../styles/wego_dashboard.css';

function Dashboard(){

    return(
        <div id="dashboard">
            <Navbar/>
            <div className="row mx-0">
                <div id="sidebarHolder" className="col-3">
                    <FleetPanel/>
                </div>
                <div id="opsMapHolder" className="col-9">
                    <div className="row mx-0">
                        <div className="col-2 px-0">
                            <OptionsPanel/>
                        </div>
                        <div className="col-10 px-0">
                            <Map/>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    );
}

export default Dashboard;