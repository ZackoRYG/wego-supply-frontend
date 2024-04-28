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

    const [markers, setMarkers] = useState({});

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
            OTW: '#2db7e1',           // Aqua
            MAINTENANCE: '#daa25f',   // Goldenrod
            ERROR: '#ba1a1a'          // Error
        };

        return statusToColorMap[vehicleStatus]
    }

    // Function to get a marker by ID
    function getMarkerById(markerId) {
        return markers[markerId] || null;
    }

    function prependLocationToRoute(vehicle){

        let returnRoute = []

        if (vehicle.route.length != 0) {
            const vehicleLocation = [vehicle.veh_lon, vehicle.veh_lat]

            const routeWithPrepended = [
                vehicleLocation, // New lat long
                ...vehicle.route   // Spread the existing array
            ];

            returnRoute = routeWithPrepended
        }

        return returnRoute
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
        let marker = getMarkerById(markerId)
        console.log(marker)
        
        console.log(vehicle)
        console.log("ADD MARKER: Lat: " + vehicle.veh_lat + " | Long: " + vehicle.veh_lon)
        console.log("MARKER 1001:" + markerId["marker-1001"])

        if (marker != null) {
            // If marker exists, update its position
            console.log("Marker exists!")
            marker.setLngLat([vehicle.veh_lon, vehicle.veh_lat]);
            marker.getElement().style.backgroundColor = getStatusColor(vehicle.status);
        } else {
            // If marker doesn't exist, add a new one
            console.log("Marker NOTE exists!")
            let newMarker = new mapboxgl.Marker(markerElement)
            .setLngLat([vehicle.veh_lon, vehicle.veh_lat])
            .addTo(map.current);

            console.log(markerId)
            setMarkers(prevMarkers => ({ ...prevMarkers, [markerId]: newMarker }));
            console.log("MARKER INSTANCE" + newMarker)
        }
    }

    function createVehicleRoute(vehicle){
        // Create a route
        console.log("2D Array: " + vehicle.route)
        // console.log("JSON -> 2D Array: " + JSON.parse(vehicle.route))

        let prependedRoute = prependLocationToRoute(vehicle)

        const geojson = {
            type: 'Feature',
            properties: {},
            geometry: {
                type: 'LineString',
                coordinates: prependedRoute
            }
        };
  
        // route id by vin
        const routeId = `route-${vehicle.vin}`;

        // update old route
        if (map.current.getSource(routeId)) {
            console.log("Route exists!")
            map.current.getSource(routeId).setData(geojson);
        }
        // add route
        else{
            console.log("Route NOT exists!")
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