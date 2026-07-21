# Setup Guide

## Prerequisites

- Node.js 16+
- npm or yarn
- MongoDB or Firebase account
- Google AdMob account

## Installation

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Configure environment variables
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Configure environment variables
npm start
```

## Environment Variables

### Backend

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
ADMOB_APP_ID=your_admob_app_id
WEBRTC_STUN_SERVERS=your_stun_servers
```

### Frontend

```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ADMOB_APP_ID=your_admob_app_id
REACT_APP_ADMOB_REWARDED_ID=your_rewarded_ad_id
```
