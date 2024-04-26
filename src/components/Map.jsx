import React, { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';

import "../styles/wego_map.css";

function Map( {vehiclesData} ){

    mapboxgl.accessToken = 'pk.eyJ1IjoiZmlubjA3IiwiYSI6ImNsc2RzeWs5bDAwZ3gyanBqNGNoYmFvejYifQ.BT-DZloFB8-nheNJvf_0Ag';
    const mapContainer = useRef(null);
    const map = useRef(null);
    const [lon, setLng] = useState(-97.75280733759806);
    const [lat, setLat] = useState(30.22900303498313);
    const [zoom, setZoom] = useState(9);

    useEffect(() => {
        if (map.current) { return; }
        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [lon, lat],
            zoom: zoom
        });
    }, [vehiclesData]);

    function getStatusColor(vehicleStatus){
        const statusToColorMap = {
            IDLE: '#206487',          // Primary
            DELIVERY: '#53b353',      // Green
            MAINTENANCE: '#daa25f',   // Goldenrod
            ERROR: '#ba1a1a'          // Error
        };

        return statusToColorMap[vehicleStatus]
    }

    function createVehicleMarker(vehicle){
        // Create a marker element
        const markerElement = document.createElement('div');
        markerElement.className = 'marker';
        markerElement.style.width = '10px'; // Set width
        markerElement.style.height = '10px'; // Set height
        markerElement.style.borderRadius = '50%'; // Make it a circle
        markerElement.style.backgroundColor = getStatusColor(vehicle.status)

        // Create a marker at the vehicle's coordinates
        const markerId = `marker-${vehicle.vin}`;
        let marker = map.current.getLayer(markerId);
        
        console.log(vehicle)
        console.log("Lat: " + vehicle.veh_lat + " | Long: " + vehicle.veh_lon)

        if (marker) {
            // If marker exists, update its position
            marker.setLngLat([vehicle.veh_lon, vehicle.veh_lat]);
        } else {
            // If marker doesn't exist, add a new one
            new mapboxgl.Marker(markerElement)
            .setLngLat([vehicle.veh_lon, vehicle.veh_lat])
            .addTo(map.current);
        }
    }

    function createVehicleRoute(vehicle){
        // Create a route
        const geojson = {
            type: 'Feature',
            properties: {},
            geometry: {
                type: 'LineString',
                coordinates: vehicle.route
            }
        };
  
        // route id by vin
        const routeId = `route-${vehicle.vin}`;

        // update old route
        if (map.current.getSource(routeId)) {
            map.current.getSource(routeId).setData(geojson);
        }
        // add route
        else{
        map.current.addLayer({
            id: routeId,
            type: 'line',
            source: {
                type: 'geojson',
                data: geojson
            },
            layout: {
                'line-join': 'round',
                'line-cap': 'round'
            },
            paint: {
                'line-color': '#3887be',
                'line-width': 5,
                'line-opacity': 0.75
            }
        });
        }
    }

    async function showVehiclesAndRoutes() {
      // Loop through each vehicle in vehiclesData
      vehiclesData.forEach((vehicle) => {

        createVehicleMarker(vehicle)
        createVehicleRoute(vehicle)

    });
  }
  

    showVehiclesAndRoutes();

    return (
        <div id="fleetMap" ref={mapContainer}></div>
    );
}

export default Map;