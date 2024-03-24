import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [vehicle_request_count, setOrderCount] = useState(0);
  const retrieveCount = () => {
    fetch('http://127.0.0.1:6969/retrieve-counter')
    .then(
      res => res.json()
    )
    .then(
      data => {
        setOrderCount(data.count_sum)
        console.log(data)
      }
    )
  }

  useEffect(() => {
    retrieveCount();
  }, []);

  const callApi = () => {
    fetch('http://127.0.0.1:6969/call-backend', {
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
      <h1>Vehicle Skinny Dashboard</h1>
      <div className="card">
        <p>
        Vehicle Requests: {vehicle_request_count}
        </p>
      </div>
    </>
  )
}

export default App
