import Accordion from 'react-bootstrap/Accordion';

import VehicleTab from "../components/VehicleTab.jsx";

import "../styles/wego_fleet_tab.css";

function FleetTab(props) {

    // const fleetIDInit = "#fleet" + props.fleetID;

    return (
        <Accordion.Item eventKey={props.fleetID}>
            <Accordion.Header>FLEET NAME</Accordion.Header>
            <Accordion.Body className="p-0">
                <VehicleTab status="idle"/>
                <VehicleTab status="deliv"/>
                <VehicleTab status="maint"/>
                <VehicleTab status="error"/>
            </Accordion.Body>
        </Accordion.Item>
    );
}

export default FleetTab;