

function Map(){

    const fleetMap = document.getElementById("fleetMap");

    const accessToken = 'pk.eyJ1IjoiZmlubjA3IiwiYSI6ImNsc2RzeWs5bDAwZ3gyanBqNGNoYmFvejYifQ.BT-DZloFB8-nheNJvf_0Ag';
    
    var markerLon = -97.75280733759806
    var markerLat = 30.22900303498313
    
    mapboxgl.accessToken = accessToken;
    
    // fetch('data.json')
    // .then(response => response.json())
    // .then(data => {
    //     const geojson = {
    //         type: 'FeatureCollection',
    //         features: data
    //     };
    //     console.log(geojson); // Use the geojson data
    //     this.forceUpdate();
    // })
    // .catch(error => console.error('Error loading JSON:', error));
    
    const geojson = {
                type: 'FeatureCollection',
                features: [
                    {
                        "type": "Feature",
                        "geometry": {
                        "type": "Point",
                        "coordinates": [
                            -11,
                            38
                        ]
                        }
                    },
                    {
                        "type": "Feature",
                        "geometry": {
                        "type": "Point",
                        "coordinates": [
                            -12,
                            77
                        ]
                        }
                    },
                    {
                        "type": "Feature",
                        "geometry": {
                        "type": "Point",
                        "coordinates": [
                            -171,
                            57
                        ]
                        }
                    },
                    {
                        "type": "Feature",
                        "geometry": {
                        "type": "Point",
                        "coordinates": [
                            -14,
                            59
                        ]
                        }
                    },
                    {
                        "type": "Feature",
                        "geometry": {
                        "type": "Point",
                        "coordinates": [
                            115,
                            -41
                        ]
                        }
                    }
                    ]
            };
    
    var map = new mapboxgl.Map({
        container: "fleetMap",
        style: 'mapbox://styles/mapbox/streets-v11', // stylesheet location
        center: [markerLon, markerLat], // starting position [longitude, latitude]
        zoom: 15 // starting zoom
    });
    
    // add markers to map
    for (const feature of geojson.features) {
        // create a HTML element for each feature
        const el = document.createElement('div');
        el.className = 'marker';
    
        // make a marker for each feature and add to the map
        new mapboxgl.Marker(el).setLngLat(feature.geometry.coordinates).addTo(map);
    }
    
    function getLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(showPosition);
                const marker = new mapboxgl.Marker().setLngLat([markerLon, markerLat]).addTo(map);
        } else {
            fleetMap.innerHTML = "Geolocation is not supported by this browser.";
        }
    }
    function showPosition(position) {
        markerLat = position.coords.latitude;
        markerLon = position.coords.longitude;
    }
    
    const nav = new mapboxgl.NavigationControl({
        showCompass: true,
        showZoom: true,
        visualizePitch: true});
        
    map.addControl(nav, 'bottom-right');

    return (
        <div id="fleetMap" className="col-10" style={{ height: 500 }}></div>
    );
}

export default Map;