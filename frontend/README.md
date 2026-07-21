# Connect Me - Frontend App

## Overview

React app with:
- Google Gmail login
- Video call interface
- Ad modal with earnings tracking
- Real-time user matching

## Installation

```bash
npm install
cp .env.local.example .env.local
```

## Configuration

Edit `.env.local`:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
```

## Running

```bash
# Development
npm start

# Build for production
npm run build
```

App opens at http://localhost:3000

## Pages

### `/` - Home
- User profile with earnings stats
- Quick stats display (ads watched, earnings, calls)
- Call to action button
- AdSense ad space

### `/login` - Login
- Google OAuth button
- No password needed
- Auto-redirect on login

### `/video-call` - Video Call
- Ad modal before call
- Video grid when connected
- Random user matching
- Real-time WebRTC streaming

## Components

### AdModal
- 30-second ad countdown
- Google AdSense integration
- Earnings display
- Ad completion logging

## Features

- ✅ Google Gmail authentication
- ✅ No password required
- ✅ Google AdSense ad integration
- ✅ Real-time video calling
- ✅ Random user matching
- ✅ Earnings tracking
- ✅ Responsive design

## Deployment

See `DEPLOYMENT.md` for full instructions.

### Quick Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Then add environment variable in Vercel dashboard:
- `REACT_APP_API_URL` = your backend URL
- `REACT_APP_GOOGLE_CLIENT_ID` = your client ID
