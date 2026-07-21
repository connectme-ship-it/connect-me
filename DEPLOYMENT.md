# Connect Me - Complete Deployment Guide

## Quick Start (Local Development)

### Prerequisites
- Node.js 16+ installed
- MongoDB running locally or MongoDB Atlas account
- Google OAuth credentials
- Google AdSense account

### Step 1: Clone & Setup

```bash
git clone https://github.com/connectme-ship-it/connect-me.git
cd connect-me
```

### Step 2: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/connect-me
JWT_SECRET=your_super_secret_key_12345
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
ADSENSE_PUBLISHER_ID=ca-pub-xxxxxxxxxxxxxxxx
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Step 3: Frontend Setup

```bash
cd ../frontend
npm install
cp .env.local.example .env.local
```

Edit `frontend/.env.local`:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

### Step 4: Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App opens at http://localhost:3000
```

## Deploying to Production

### Option 1: Deploy on Heroku (Free)

**Backend on Heroku:**
```bash
heroku create your-app-backend
heroku config:set PORT=5000
heroku config:set MONGO_URI=your_mongodb_atlas_uri
heroku config:set GOOGLE_CLIENT_ID=your_google_client_id
heroku config:set GOOGLE_CLIENT_SECRET=your_google_client_secret
heroku config:set ADSENSE_PUBLISHER_ID=ca-pub-xxxxxxxxxxxxxxxx
heroku config:set FRONTEND_URL=https://your-frontend-url
cd backend && git push heroku main
```

**Frontend on Vercel/Netlify:**
```bash
# Vercel
vercel

# Add environment variable:
# REACT_APP_API_URL=https://your-backend-url
```

### Option 2: Deploy on Railway.app (Easy & Free)

1. Push to GitHub
2. Connect GitHub repo to Railway.app
3. Add MongoDB service
4. Set environment variables
5. Deploy with one click

### Option 3: Deploy on AWS/GCP

**Backend:**
- Use EC2 or Google Cloud Run
- Set up MongoDB Atlas
- Configure environment variables

**Frontend:**
- Deploy to S3 + CloudFront
- Or use Amplify

## Getting Google Credentials

### Google OAuth Setup
1. Go to https://console.cloud.google.com
2. Create new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add redirect URIs:
   - http://localhost:3000 (dev)
   - https://yourdomain.com (production)
6. Copy Client ID and Secret

### Google AdSense Setup
1. Go to https://adsense.google.com
2. Sign up with your Google account
3. Wait for approval (24-48 hours)
4. Create ad units
5. Copy ad codes (ca-pub-xxx and ad-slot-xxx)

## Production URLs Template

Once deployed, your app URLs will be:

```
Backend API: https://your-app-backend.herokuapp.com
Frontend App: https://your-app.vercel.app
Home Page: https://your-app.vercel.app/
Login Page: https://your-app.vercel.app/login
Video Call: https://your-app.vercel.app/video-call
```

## Environment Variables Checklist

- [ ] MONGO_URI - MongoDB connection string
- [ ] JWT_SECRET - Random secret key
- [ ] GOOGLE_CLIENT_ID - From Google Cloud
- [ ] GOOGLE_CLIENT_SECRET - From Google Cloud
- [ ] ADSENSE_PUBLISHER_ID - From AdSense (ca-pub-xxx)
- [ ] FRONTEND_URL - Your frontend domain
- [ ] REACT_APP_API_URL - Your backend API URL
- [ ] REACT_APP_GOOGLE_CLIENT_ID - Same as backend

## Testing the App

1. **Login:** Click "Login with Gmail"
2. **Grant permissions:** Allow camera, microphone
3. **Watch Ad:** See 30-second ad placeholder
4. **Start Call:** Get matched with random user
5. **Earn:** See $0.50 added to earnings

## Troubleshooting

### Port already in use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### MongoDB connection failed
- Check MONGO_URI is correct
- Ensure IP whitelist in MongoDB Atlas
- Verify credentials

### Google login not working
- Verify Client ID and Secret
- Check redirect URIs match
- Check browser console for errors

### AdSense ads not showing
- Wait 24-48 hours after AdSense approval
- Verify ad slot codes are correct
- Check that ads aren't blocked

## Need Help?

Check the individual setup guides:
- Backend: See `backend/README.md`
- Frontend: See `frontend/README.md`
- Ads: See `docs/AD_STRATEGY.md`
- OAuth: See `docs/GOOGLE_OAUTH_SETUP.md`
