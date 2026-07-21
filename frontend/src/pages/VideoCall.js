import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import '../styles/VideoCall.css';
import AdModal from '../components/AdModal';

const VideoCall = () => {
  const [socket, setSocket] = useState(null);
  const [callActive, setCallActive] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const [adWatched, setAdWatched] = useState(false);
  const [inQueue, setInQueue] = useState(false);
  const [searching, setSearching] = useState(false);
  const [connectedUser, setConnectedUser] = useState(null);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);

  useEffect(() => {
    const newSocket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('call-matched', async (data) => {
      console.log('Call matched with:', data.partnerData);
      setConnectedUser(data);
      setSearching(false);
      setCallActive(true);
    });

    newSocket.on('call-ended', () => {
      endCall();
    });

    return () => newSocket.close();
  }, []);

  const handleStartCall = async () => {
    // Show ad modal first
    setShowAdModal(true);
  };

  const handleAdCompleted = async () => {
    setAdWatched(true);
    setShowAdModal(false);
    
    // Start searching for a random user
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }, 
        audio: true 
      });
      
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      
      setInQueue(true);
      setSearching(true);
      
      // Join queue for random matching
      if (socket) {
        socket.emit('join-video-call-queue', {
          userId: localStorage.getItem('userId') || 'anonymous',
          username: localStorage.getItem('username') || 'User'
        });
      }
    } catch (error) {
      console.error('Error accessing media devices:', error);
      alert('Unable to access camera/microphone. Please check permissions.');
      setAdWatched(false);
    }
  };

  const endCall = () => {
    setCallActive(false);
    setInQueue(false);
    setSearching(false);
    setAdWatched(false);
    setConnectedUser(null);
    
    if (localVideoRef.current?.srcObject) {
      localVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    if (remoteVideoRef.current?.srcObject) {
      remoteVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
  };

  const handleEndCall = () => {
    if (socket && connectedUser) {
      socket.emit('end-video-call', { 
        callId: connectedUser.callId,
        targetSocketId: connectedUser.partnerId
      });
    }
    endCall();
  };

  return (
    <div className="video-call-container">
      {showAdModal && (
        <AdModal 
          onAdComplete={handleAdCompleted}
          onSkip={() => setShowAdModal(false)}
        />
      )}
      
      {!callActive && !adWatched && (
        <div className="video-call-start">
          <div className="start-content">
            <h2>Start a Random Video Call</h2>
            <p>Watch an ad and get connected with a random user worldwide</p>
            <button className="button button-primary start-button" onClick={handleStartCall}>
              Watch Ad & Start Call
            </button>
          </div>
        </div>
      )}

      {searching && (
        <div className="searching-overlay">
          <div className="searching-content">
            <div className="spinner"></div>
            <h3>Searching for a random user...</h3>
            <p>Please wait while we find someone for you</p>
            <button className="button button-danger" onClick={endCall}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {callActive && (
        <div className="video-grid">
          <div className="video-box local">
            <video ref={localVideoRef} autoPlay muted playsInline />
            <p>You</p>
          </div>
          <div className="video-box remote">
            <video ref={remoteVideoRef} autoPlay playsInline />
            <p>{connectedUser?.partnerData?.username || 'Stranger'}</p>
          </div>
        </div>
      )}

      {callActive && (
        <div className="call-controls">
          <button className="button button-danger" onClick={handleEndCall}>
            End Call
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoCall;
