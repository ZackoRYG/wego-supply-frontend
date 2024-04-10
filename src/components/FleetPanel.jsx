import FleetTab from "../components/FleetTab.jsx";

import "../styles/wego_fleet_panel.css";

function FleetPanel() {

    return (
        <div className="accordion accordion-flush" id="fleetPanel">
            <FleetTab fleetID="1"/>
            <FleetTab fleetID="2"/>
            <FleetTab fleetID="3"/>
            <FleetTab fleetID="4"/>
            <FleetTab fleetID="5"/>
            <span></span> {/* If you remove this the last item's margins will not appear properly. */}
        </div>
    );
}

export default FleetPanel;