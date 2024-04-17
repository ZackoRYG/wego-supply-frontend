import "../styles/wego_vehicle_item.css";

function VehicleTab(props) {

    let vehicleClass = "indicator " + props.status;

    const handleVehicleClick = (e) => {
        // Things will go here eventually
    }

    return (
        <a href="#1" className="vehicle" onClick={handleVehicleClick}>
            <span className={vehicleClass}></span>Car1
        </a>
    );
}

export default VehicleTab;