import VehicleTab from "../components/VehicleTab.jsx";

function FleetTab() {

    return (
        <div className="accordion accordion-flush" id="fleetPanel">
            <div className="accordion-item">
                <h2 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#fleet1">
                        FLEET NAME
                    </button>
                </h2>
                <div id="fleet1" className="accordion-collapse collapse show">
                    <div className="accordion-body py-0 px-2">
                        <VehicleTab/>
                        <VehicleTab/>
                        <VehicleTab/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FleetTab;