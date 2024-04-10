import VehicleTab from "../components/VehicleTab.jsx";

import "../styles/wego_fleet_tab.css";

function FleetTab(props) {

    const fleetIDInit = "#fleet" + props.fleetID;

    return (
        <div className="accordion-item">
            <h2 className="accordion-header">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target={fleetIDInit}>
                    FLEET NAME
                </button>
            </h2>
            <div id={fleetIDInit} className="accordion-collapse collapse show">
                <div className="accordion-body py-0 px-2">
                    <VehicleTab/>
                    <VehicleTab/>
                    <VehicleTab/>
                </div>
            </div>
        </div>
    );
}

export default FleetTab;