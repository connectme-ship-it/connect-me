import React, { useState, useEffect } from 'react';
import '../styles/AdModal.css';

const AdModal = ({ onAdComplete, onSkip }) => {
  const [timeLeft, setTimeLeft] = useState(30);
  const [adPlaying, setAdPlaying] = useState(true);

  useEffect(() => {
    if (!adPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setAdPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [adPlaying]);

  const handleSkip = () => {
    if (timeLeft <= 0) {
      onAdComplete();
    }
  };

  return (
    <div className="ad-modal-overlay">
      <div className="ad-modal">
        <div className="ad-header">
          <h3>Watch an Ad to Start Calling</h3>
          <span className="timer">Earn: $0.50</span>
        </div>
        
        <div className="ad-content">
          <div className="ad-player">
            {adPlaying ? (
              <div className="video-placeholder">
                <div className="ad-icon">📺</div>
                <p>Ad playing...</p>
                <p className="time">Time remaining: {timeLeft}s</p>
              </div>
            ) : (
              <div className="video-placeholder completed">
                <div className="ad-icon">✓</div>
                <p>Ad completed!</p>
                <p>You earned $0.50</p>
              </div>
            )}
          </div>
        </div>

        <div className="ad-footer">
          {timeLeft > 0 ? (
            <p className="warning">Video ad - Please wait {timeLeft} seconds...</p>
          ) : (
            <p className="success">Ad completed! Ready to start your call.</p>
          )}
          <button 
            className="button button-primary skip-button" 
            onClick={handleSkip}
            disabled={timeLeft > 0}
          >
            {timeLeft > 0 ? `Skip in ${timeLeft}s` : 'Start Calling'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdModal;
