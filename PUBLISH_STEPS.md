# Deploy Connect Me App to Production (FREE)

## Option 1: Deploy Backend on Render.com (EASIEST)

### Step 1: Prepare Backend
✅ Backend is already configured with `render.yaml`

### Step 2: Create Render Account
1. Go to https://render.com
2. Click "Sign Up" → Choose GitHub
3. Authorize GitHub access
4. Create new account

### Step 3: Deploy Backend
1. In Render dashboard, click "New +" → "Web Service"
2. Select your GitHub repo: `connectme-ship-it/connect-me`
3. **Name**: `connect-me-backend`
4. **Runtime**: `Node`
5. **Build Command**: `npm install`
6. **Start Command**: `npm start`
7. **Plan**: Free
8. Click "Create Web Service"

### Step 4: Add Environment Variables
1. Go to Settings tab in your Render service
2. Add these environment variables:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/connect-me
   JWT_SECRET=your-super-secret-key-12345
   GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ADSENSE_PUBLISHER_ID=ca-pub-xxxxxxxxxxxxxxxx
   FRONTEND_URL=https://your-frontend-url.vercel.app
   NODE_ENV=production
   ```
3. Click "Save"

### Step 5: Get Backend URL
- Your backend URL: `https://connect-me-backend.onrender.com`
- **Save this URL** for frontend deployment

---

## Option 2: Deploy Frontend on Vercel (EASIEST)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up" → Choose GitHub
3. Authorize GitHub access

### Step 2: Deploy Frontend
1. Click "New Project"
2. Select your repo: `connectme-ship-it/connect-me`
3. **Framework Preset**: React
4. **Root Directory**: `frontend`
5. Click "Deploy"

### Step 3: Add Environment Variables
1. Go to Project Settings → Environment Variables
2. Add:
   ```
   REACT_APP_API_URL=https://connect-me-backend.onrender.com
   REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
   ```
3. Click "Save"
4. Click "Deployments" → Redeploy latest commit

### Step 4: Get Frontend URL
- Your frontend URL: `https://connect-me.vercel.app` (or custom domain)
- Update backend's `FRONTEND_URL` environment variable with this

---

## Step 6: Update MongoDB Atlas (Required)

1. Go to https://www.mongodb.com/atlas
2. Click "Get Started Free"
3. Create account → Create cluster
4. In Security tab, add these IP addresses to whitelist:
   - `0.0.0.0/0` (allows all, not ideal but works for testing)
   - Or add specific IPs of Render and your machine
5. Create database user with password
6. Click "Connect" → Choose "Connect your application"
7. Copy connection string: `mongodb+srv://username:password@cluster.mongodb.net/connect-me?retryWrites=true&w=majority`
8. Use this as `MONGO_URI` in Render environment variables

---

## Step 7: Update Google OAuth Redirect URIs

1. Go to https://console.cloud.google.com
2. Select your project
3. Go to Credentials → OAuth 2.0 Client ID
4. Edit and add these redirect URIs:
   ```
   http://localhost:3000
   https://your-frontend-url.vercel.app
   https://your-frontend-url.vercel.app/
   ```
5. Save

---

## ✅ Final Checklist

- [ ] Backend deployed on Render.com
- [ ] Frontend deployed on Vercel.com
- [ ] MongoDB Atlas cluster created
- [ ] Environment variables set in both platforms
- [ ] Google OAuth redirect URIs updated
- [ ] Can login with Gmail
- [ ] Can start video call
- [ ] Can watch ad and earn money

---

## 🎉 Your Live App URLs

```
Backend API: https://connect-me-backend.onrender.com
Frontend App: https://connect-me.vercel.app
Home Page: https://connect-me.vercel.app/
Login Page: https://connect-me.vercel.app/login
Video Call: https://connect-me.vercel.app/video-call
```

---

## Troubleshooting Deployment

### Backend won't start
- Check Render logs: Dashboard → Logs tab
- Verify all environment variables are set
- Check MongoDB connection string is correct

### Frontend won't deploy
- Check Vercel logs
- Verify build command: `npm run build`
- Check environment variables have correct format

### Login fails
- Verify Google Client ID matches in both frontend and backend
- Check that redirect URI is added in Google Cloud Console
- Check browser console for error messages

### Video call not working
- Check browser console for errors
- Verify WebSocket connection to backend
- Check CORS is enabled (backend has cors middleware)

---

## Cost

✅ **Completely FREE**
- Render.com: Free tier for web services
- Vercel: Free tier for frontend
- MongoDB Atlas: Free tier (512MB storage)
- Google Cloud: Free tier (limits apply)
- Google AdSense: Revenue sharing (no cost)

**Total Cost: $0/month** 💰

---

## Next: Get Google Credentials

### For OAuth:
1. https://console.cloud.google.com
2. Create project → Enable Google+ API
3. Create OAuth credentials
4. Get Client ID and Secret

### For AdSense:
1. https://adsense.google.com
2. Sign up → Wait 24-48 hours for approval
3. Create ad units
4. Get Publisher ID (ca-pub-xxx)

**Then paste your AdSense codes when ready!**
