# Connect Me - Backend API

## Overview

Express.js server providing:
- Google OAuth authentication
- WebSocket-based video call matching
- Ad earnings tracking
- User profile management

## Installation

```bash
npm install
cp .env.example .env
```

## Configuration

Edit `.env` with your credentials:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/connect-me
JWT_SECRET=your_secret_key
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxx
FRONTEND_URL=http://localhost:3000
```

## Running

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `GET /api/auth/google-auth-url` - Get Google OAuth URL
- `POST /api/auth/google-callback` - Handle OAuth callback
- `GET /api/auth/profile/:userId` - Get user profile

### Ads
- `POST /api/ads/log-ad-completion` - Log completed ad
- `GET /api/ads/user-earnings/:userId` - Get user earnings

## WebSocket Events

### Client → Server
- `join-video-call-queue` - Join matching queue
- `webrtc-offer` - Send WebRTC offer
- `webrtc-answer` - Send WebRTC answer
- `ice-candidate` - Send ICE candidate
- `end-video-call` - End active call

### Server → Client
- `call-matched` - Found matching user
- `webrtc-offer` - Received WebRTC offer
- `webrtc-answer` - Received WebRTC answer
- `ice-candidate` - Received ICE candidate
- `call-ended` - Call was ended

## Database Models

### User
```javascript
{
  username: String,
  email: String,
  googleId: String,
  profilePicture: String,
  adsWatched: Number,
  totalEarnings: Number,
  videoCalls: Number,
  createdAt: Date
}
```

### AdLog
```javascript
{
  userId: ObjectId,
  viewed: Boolean,
  completedAt: Date,
  earnedAmount: Number (0.50),
  forVideoCall: Boolean
}
```

## Deployment

See `DEPLOYMENT.md` for full instructions.
