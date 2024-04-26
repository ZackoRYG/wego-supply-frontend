import React, { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';

import "../styles/wego_map.css";

function Map( {vehiclesData} ){

    // const fleetMap = document.getElementById("fleetMap");
    const placeHolderVIN = 1001

    const backend_url = process.env.REACT_APP_BACKEND_URL;
    const api_route = process.env.API_ROUTE;
    const data_route = process.env.DATA_ROUTE;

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

        console.log("Test: " + vehiclesData)
    }, [vehiclesData]);

    async function showRoutes() {
      // Loop through each vehicle in vehiclesData
      vehiclesData.forEach((vehicle) => {
        console.log(vehicle.route)

        const geojson = {
            type: 'Feature',
            properties: {},
            geometry: {
                type: 'LineString',
                coordinates: vehicle.route
            }
        };
  
        const layerId = `route-${vehicle.vin}`;

        if (map.current.getSource(layerId)) {
        map.current.getSource(layerId).setData(geojson);
        }
        else{
        map.current.addLayer({
            id: layerId,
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
    });
  }
  

    showRoutes();

    return (
        <div id="fleetMap" ref={mapContainer}></div>
    );
}

export default Map;