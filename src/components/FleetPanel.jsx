import Accordion from 'react-bootstrap/Accordion';

import FleetTab from "../components/FleetTab.jsx";

import "../styles/wego_fleet_panel.css";

function FleetPanel( {vehiclesData} ) {

    return (
        <Accordion defaultActiveKey={['1']} flush alwaysOpen id="fleetPanel">
            <FleetTab fleetID="1" vehiclesData={vehiclesData}/>
            {/* <FleetTab fleetID="2"/>
            <FleetTab fleetID="3"/>
            <FleetTab fleetID="4"/>
            <FleetTab fleetID="5"/> */}
            <span></span> {/* If you remove this the last item's margins will not appear properly. */}
        </Accordion>
    );
}

export default FleetPanel;