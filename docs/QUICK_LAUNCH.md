# Quick Launch Checklist

## Before You Start

- [ ] Node.js 16+ installed
- [ ] MongoDB running (local or Atlas)
- [ ] Google OAuth credentials obtained
- [ ] Google AdSense account created

## Setup in 5 Minutes

### 1. Clone Repository
```bash
git clone https://github.com/connectme-ship-it/connect-me.git
cd connect-me
```

### 2. Backend Setup (Terminal 1)
```bash
cd backend
npm install
echo "MONGO_URI=mongodb://localhost:27017/connect-me
JWT_SECRET=dev-secret-key
GOOGLE_CLIENT_ID=YOUR_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_CLIENT_SECRET
ADSENSE_PUBLISHER_ID=ca-pub-xxxxxxxxxxxxxxxx
FRONTEND_URL=http://localhost:3000
PORT=5000" > .env
npm run dev
```

### 3. Frontend Setup (Terminal 2)
```bash
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID" > .env.local
npm start
```

### 4. Open in Browser
- App opens at: **http://localhost:3000**
- Click "Login with Gmail"
- Click "Start Video Call"
- Watch ad → Get matched → Video call!

## Getting Google Credentials (5 minutes)

### OAuth Credentials:
1. https://console.cloud.google.com
2. New Project → Enable Google+ API
3. Create OAuth 2.0 credentials
4. Add http://localhost:3000 to redirect URIs
5. Copy Client ID and Secret

### AdSense Setup:
1. https://adsense.google.com
2. Sign up → Wait 24-48 hours for approval
3. Create ad units
4. Copy Publisher ID (ca-pub-xxx)

## Project Structure

```
connect-me/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # Google OAuth
│   │   └── ads.js           # Ad earnings
│   ├── models/
│   │   ├── User.js
│   │   ├── AdLog.js
│   │   └── VideoCallSession.js
│   ├── server.js            # Express + Socket.io
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js      # Dashboard
│   │   │   ├── Login.js     # Gmail login
│   │   │   └── VideoCall.js # Video interface
│   │   ├── components/
│   │   │   └── AdModal.js   # Ad with countdown
│   │   ├── styles/
│   │   └── App.js
│   └── .env.local
│
└── docs/
    ├── AD_STRATEGY.md
    ├── GOOGLE_OAUTH_SETUP.md
    └── DEPLOYMENT.md
```

## App Flow

```
1. User visits http://localhost:3000
2. If not logged in → Redirect to /login
3. Click "Login with Gmail" → Google popup
4. Grant permissions → Redirected to home (/)
5. See stats: Ads watched, Earnings, Video calls
6. Click "Start Video Call"
7. Ad modal appears (30 seconds)
8. User watches ad → Earn $0.50
9. Join queue for matching
10. Get matched with random user
11. WebRTC video call starts
12. Call ends → Back to home
13. Repeat!
```

## Testing Locally

### Test Gmail Login
- Use your own Gmail account
- Grant camera/microphone permissions

### Test Ad System
- Ad modal counts down 30 seconds
- After 30s, button enables
- Click button → Earnings update

### Test Video Call
- Use 2 browser windows
- Login in both
- Start video call in both → Auto-match
- See both videos streaming

## Production Deployment

### Deploy Backend (Heroku)
```bash
cd backend
heroku create your-app-backend
heroku config:set MONGO_URI=your_atlas_uri
heroku config:set GOOGLE_CLIENT_ID=xxx
heroku config:set GOOGLE_CLIENT_SECRET=xxx
heroku config:set FRONTEND_URL=https://your-frontend.vercel.app
git push heroku main
```

### Deploy Frontend (Vercel)
```bash
cd frontend
vercel
# Add env vars in dashboard:
# REACT_APP_API_URL=https://your-app-backend.herokuapp.com
# REACT_APP_GOOGLE_CLIENT_ID=xxx
```

### Production URLs
- Backend: https://your-app-backend.herokuapp.com
- Frontend: https://your-app.vercel.app
- Login: https://your-app.vercel.app/login
- Video Call: https://your-app.vercel.app/video-call

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | `lsof -ti:5000 \| xargs kill -9` |
| MongoDB connection error | Check MONGO_URI in .env |
| Google login fails | Verify Client ID and redirect URI |
| Ads not showing | Wait 24-48 hrs after AdSense approval |
| Video won't start | Check camera/microphone permissions |

## Next Steps

1. ✅ Setup locally and test
2. ✅ Get Google credentials
3. ✅ Apply for AdSense
4. ✅ Deploy to production
5. ✅ Monitor earnings and user engagement

## Questions?

Refer to:
- `docs/AD_STRATEGY.md` - How ads work
- `docs/GOOGLE_OAUTH_SETUP.md` - OAuth setup
- `DEPLOYMENT.md` - Production deployment
