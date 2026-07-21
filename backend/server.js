const express = require('express');
const socketIO = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Create HTTP server
const server = require('http').createServer(app);

// Socket.IO setup
const io = socketIO(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Store active users for random matching
const activeUsers = new Map();
const callPairs = new Map();

// Socket connection handling
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // User joins queue for random video call
  socket.on('join-video-call-queue', (userData) => {
    activeUsers.set(socket.id, { socketId: socket.id, ...userData });
    console.log('User joined queue:', socket.id, 'Total in queue:', activeUsers.size);

    // Try to match with another user
    if (activeUsers.size >= 2) {
      const [user1Id, user1Data] = [...activeUsers.entries()][0];
      const [user2Id, user2Data] = [...activeUsers.entries()][1];

      // Create call pair
      const callId = `${user1Id}-${user2Id}`;
      callPairs.set(callId, { user1Id, user2Id, createdAt: Date.now() });

      // Remove from queue
      activeUsers.delete(user1Id);
      activeUsers.delete(user2Id);

      // Notify both users
      io.to(user1Id).emit('call-matched', { callId, partnerId: user2Id, partnerData: user2Data });
      io.to(user2Id).emit('call-matched', { callId, partnerId: user1Id, partnerData: user1Data });

      console.log('Users matched for call:', user1Id, user2Id);
    }
  });

  // Handle WebRTC offer
  socket.on('webrtc-offer', (data) => {
    const { callId, offer, targetSocketId } = data;
    io.to(targetSocketId).emit('webrtc-offer', { callId, offer, fromSocketId: socket.id });
  });

  // Handle WebRTC answer
  socket.on('webrtc-answer', (data) => {
    const { callId, answer, targetSocketId } = data;
    io.to(targetSocketId).emit('webrtc-answer', { callId, answer, fromSocketId: socket.id });
  });

  // Handle ICE candidates
  socket.on('ice-candidate', (data) => {
    const { callId, candidate, targetSocketId } = data;
    io.to(targetSocketId).emit('ice-candidate', { callId, candidate, fromSocketId: socket.id });
  });

  // End video call
  socket.on('end-video-call', (data) => {
    const { callId, targetSocketId } = data;
    io.to(targetSocketId).emit('call-ended', { callId });
    if (callPairs.has(callId)) {
      callPairs.delete(callId);
    }
    console.log('Call ended:', callId);
  });

  // User disconnects
  socket.on('disconnect', () => {
    activeUsers.delete(socket.id);
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
