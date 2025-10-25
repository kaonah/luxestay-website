import React, { useEffect, useState } from 'react';

function App() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/hotels/')
      .then(response => response.json())
      .then(data => setHotels(data))
      .catch(error => console.error('Error fetching hotels:', error));
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>LuxeStay – Boutique Hotels</h1>
      {hotels.length === 0 ? (
        <p>Loading hotels...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {hotels.map(hotel => (
            <div key={hotel.id} style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '20px', backgroundColor: '#f9f9f9' }}>
              <img src={hotel.image_url} alt={hotel.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
              <h2>{hotel.name}</h2>
              <p><strong>Location:</strong> {hotel.location}</p>
              <p><strong>Price per night:</strong> ${hotel.price_per_night}</p>
              <p><strong>Rating:</strong> {hotel.rating}</p>
              <p>{hotel.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
