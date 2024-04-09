import { useState, useEffect } from 'react';

import Navbar from '../components/Navbar.jsx';

function SkinnyDashboard() {
  const backend_url = process.env.REACT_APP_BACKEND_URL;
  const api_route = process.env.API_ROUTE;
  const user_route = process.env.USER_ROUTE;
  
  const [count, setCount] = useState(0);
  const [vehicle_request_count, setOrderCount] = useState(0);
  const retrieveCount = () => {
    // fetch(`${backend_url}${api_route}/retrieve-counter`)
    // .then(
    //   res => res.json()
    // )
    // .then(
    //   data => {
    //     setOrderCount(data.count_sum)
    //     console.log(data)
    //   }
    // )
    setOrderCount(0)
  }

  useEffect(() => {
    retrieveCount();
  }, []);

  const callApi = () => {
    fetch(`${backend_url}${api_route}/call-backend`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ key: 'value' }) // Sample JSON data to send
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      console.log(response.json())
      return response.json();
    })
    .then(data => {
      console.log(data); // Handle the response data here
    })
    .catch(error => {
      console.error('There was a problem with your fetch operation:', error);
    });

  };
  return (
    <>
      <Navbar />
      <h1>Vehicle Skinny Dashboard</h1>
      <div className="card">
        <p>
        Vehicle Requests: {vehicle_request_count}
        </p>
      </div>
    </>
  )
}

export default SkinnyDashboard;
