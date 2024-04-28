import "../styles/wego_vehicle_item.css";

function VehicleTab(props) {

    let vehicleClass = "indicator " + props.status;
    let vehicleVin = props.vin

    const handleVehicleClick = (e) => {
        // Things will go here eventually
    }

    return (
        <a href="#1" className="vehicle" onClick={handleVehicleClick}>
            <span className={vehicleClass}></span>Vehicle {vehicleVin}
        </a>
    );
}

export default VehicleTab;