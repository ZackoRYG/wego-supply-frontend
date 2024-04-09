import FleetTab from "../components/FleetTab.jsx";

function VehicleSidebar() {

    return (
        <div className="col-3 p-0" style={{ backgroundColor: "white", height: 750, overflowY: "auto" }}>
            <div className="accordion accordion-flush" id="fleetPanel">
                <FleetTab/>
            </div>
        </div>
    );
}

export default VehicleSidebar;