import Accordion from 'react-bootstrap/Accordion';

import React, { useRef, useEffect, useState, useCallback } from 'react';

import VehicleTab from "../components/VehicleTab.jsx";

import "../styles/wego_fleet_tab.css";

function FleetTab(props) {

    // const fleetIDInit = "#fleet" + props.fleetID;
    const [vehiclesData, setVehiclesData] = useState([]);

    function getStatusAbbreviation(vehicleStatus){
        const statusToAbbreviationMap = {
            IDLE: 'idle',          // Primary
            OTW: 'otw',             // Aqua
            DELIVERY: 'deliv',      // Green
            MAINTENANCE: 'maint',   // Goldenrod
            ERROR: 'error'          // Error
        };

        return statusToAbbreviationMap[vehicleStatus]
    }

    useEffect(() => {
        setVehiclesData(props.vehiclesData)

        console.log(props.vehiclesData)
    }, [props]);

    return (
        <Accordion.Item eventKey={props.fleetID}>
            <Accordion.Header>FLEET NAME</Accordion.Header>
            <Accordion.Body className="p-0">
                {vehiclesData.map((vehicle, index) => (
                    <React.Fragment key={index}>
                        <VehicleTab status={getStatusAbbreviation(vehicle.status)} vin={vehicle.vin}/>
                    </React.Fragment>
                ))}
            </Accordion.Body>
        </Accordion.Item>
    );
}

export default FleetTab;