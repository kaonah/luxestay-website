import React, { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';

function Home() {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/hotels/')
      .then(response => response.json())
      .then(data => setHotels(data))
      .catch(error => console.error('Error fetching hotels:', error));
  }, []);

  const closeModal = () => setSelectedHotel(null);

  return (
    <main style={{ padding: '70px 60px' }}>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        marginBottom: '80px',
        background: 'linear-gradient(to bottom right, #faf9f6, #fff)',
        padding: '100px 20px',
        borderRadius: '18px',
        boxShadow: '0 6px 20px rgba(0,0,0,0.08)'
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '52px',
          color: '#3a2e1f',
          marginBottom: '15px'
        }}>
          Experience the Art of Luxury Travel
        </h1>
        <p style={{
          color: '#555',
          fontSize: '18px',
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          Curated sanctuaries and timeless escapes, where comfort meets culture.  
          Discover our world of handcrafted hospitality — from Italian lakesides to island hideaways.
        </p>
      </section>

      {/* Hotel Grid */}
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        textAlign: 'center',
        fontSize: '36px',
        marginBottom: '50px',
        color: '#3a2e1f'
      }}>
        Our Signature Properties
      </h2>

      {hotels.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>Loading hotels...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px'
        }}>
          {hotels.map(hotel => (
            <div
              key={hotel.id}
              onClick={() => setSelectedHotel(hotel)}
              style={{
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
                backgroundColor: '#fff',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 12px 26px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.1)';
              }}
            >
              <img
                src={hotel.image_url || 'https://images.unsplash.com/photo-1501117716987-c8e2aeb6d7be?auto=format&fit=crop&w=800&q=80'}
                alt={hotel.name}
                style={{
                  width: '100%',
                  height: '230px',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease'
                }}
              />
              <div style={{ padding: '20px 25px' }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '20px',
                  color: '#3a2e1f',
                  marginBottom: '8px'
                }}>{hotel.name}</h3>
                <p style={{ margin: '5px 0', color: '#555' }}>{hotel.location}</p>
                <p style={{ margin: '5px 0', color: '#777' }}>
                  From <span style={{ color: '#b2955b', fontWeight: 600 }}>${hotel.price_per_night}</span> / night
                </p>
                <p style={{ margin: '5px 0', color: '#777' }}>⭐ {hotel.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedHotel && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 20,
            backdropFilter: 'blur(4px)'
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '14px',
              maxWidth: '700px',
              width: '90%',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              cursor: 'default'
            }}
            onClick={e => e.stopPropagation()}
          >
            <img
              src={selectedHotel.image_url}
              alt={selectedHotel.name}
              style={{ width: '100%', height: '320px', objectFit: 'cover' }}
            />
            <div style={{ padding: '30px' }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                marginBottom: '10px',
                color: '#3a2e1f'
              }}>
                {selectedHotel.name}
              </h2>
              <p style={{ color: '#555' }}><strong>Location:</strong> {selectedHotel.location}</p>
              <p style={{ color: '#555' }}><strong>Price:</strong> ${selectedHotel.price_per_night} / night</p>
              <p style={{ color: '#555' }}><strong>Rating:</strong> {selectedHotel.rating} ⭐</p>
              <p style={{
                marginTop: '15px',
                lineHeight: '1.6',
                color: '#444'
              }}>{selectedHotel.description}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Destinations() {
  return (
    <section style={{ padding: '100px 60px', textAlign: 'center' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#3a2e1f', fontSize: '36px' }}>
        Our Destinations
      </h2>
      <p style={{ color: '#555', maxWidth: '650px', margin: '30px auto', lineHeight: '1.6' }}>
        Whether you crave the elegance of Europe, the mystique of Asia, or the barefoot charm of the Maldives — LuxeStay brings the world’s finest destinations to your fingertips.  
        <br /><br />
        From romantic villas in Lake Como to sleek skylines in Tokyo and sunlit shores of the Indian Ocean, discover the essence of travel without compromise.
      </p>
      <img
        src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1000&q=80"
        alt="Destinations"
        style={{ width: '80%', borderRadius: '15px', marginTop: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}
      />
    </section>
  );
}

function About() {
  return (
    <section style={{ padding: '100px 60px', textAlign: 'center' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#3a2e1f', fontSize: '36px' }}>
        About LuxeStay
      </h2>
      <p style={{ color: '#555', maxWidth: '700px', margin: '30px auto', lineHeight: '1.7' }}>
        LuxeStay was born from a passion for refined living and soulful experiences.  
        We believe that true luxury lies not in extravagance, but in attention to detail — in the quiet glow of a sunset suite, the scent of jasmine on coastal air, and the grace of hospitality that feels personal.
        <br /><br />
        Our team travels the world to handpick boutique properties that embody warmth, character, and timeless allure.
      </p>
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
        alt="About LuxeStay"
        style={{ width: '70%', borderRadius: '15px', marginTop: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}
      />
    </section>
  );
}

function Contact() {
  return (
    <section style={{ padding: '100px 60px', textAlign: 'center' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#3a2e1f', fontSize: '36px' }}>
        Contact Us
      </h2>
      <p style={{ color: '#555', margin: '30px auto', maxWidth: '600px', lineHeight: '1.7' }}>
        Have a question or partnership inquiry?  
        We’d love to connect with you.  
        Reach our concierge team at:
      </p>
      <p style={{ color: '#b2955b', fontWeight: 600, fontSize: '18px' }}>
        hello@luxestay.com
      </p>
      <p style={{ color: '#777', marginTop: '40px', fontSize: '15px' }}>
        LuxeStay HQ — 12 Kensington Gardens, London  
        <br /> Mon–Fri · 9am–6pm GMT
      </p>
    </section>
  );
}

function Header() {
  const linkStyle = {
    textDecoration: 'none',
    color: '#2a2a2a',
    fontWeight: 500,
    transition: 'color 0.3s ease'
  };
  return (
    <header style={{
      backgroundColor: '#fff',
      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
      padding: '20px 70px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: '28px',
        color: '#b2955b',
        letterSpacing: '1px'
      }}>
        LuxeStay
      </h1>
      <nav style={{ display: 'flex', gap: '40px' }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/destinations" style={linkStyle}>Destinations</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{
      backgroundColor: '#fff',
      padding: '35px',
      textAlign: 'center',
      fontSize: '14px',
      color: '#555',
      marginTop: '80px',
      borderTop: '1px solid #eee'
    }}>
      <p style={{ margin: 0 }}>
        © {new Date().getFullYear()} <span style={{ color: '#b2955b', fontWeight: 600 }}>LuxeStay</span> — Crafted with elegance and simplicity.
      </p>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#faf9f6', color: '#2a2a2a' }}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
