import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Connect Me</h1>
        <p>Random Video Call with Ads</p>
        <div className="home-buttons">
          <button className="button button-primary" onClick={() => navigate('/video-call')}>
            Start Random Video Call
          </button>
        </div>
        <div className="info-section">
          <h3>How It Works</h3>
          <p>Watch ads to unlock random video connections with other users! Earn money by watching ads and making calls.</p>
          <ul>
            <li>✓ Watch 30-second ad before each call</li>
            <li>✓ Earn $0.50 per ad viewed</li>
            <li>✓ Connect with random users worldwide</li>
            <li>✓ HD video quality</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
