# Ad Monetization Strategy for Connect Me

## Overview

Connect Me uses an **ad-required model for video calls**. Every user must watch a rewarded ad before initiating a random video call with another user.

## Ad Flow

```
User Opens App
    ↓
Click "Start Random Video Call"
    ↓
Watch 30-second Rewarded Ad (Earn $0.50)
    ↓
Join Queue for Random Matching
    ↓
Matched with Random User
    ↓
Start HD Video Call
    ↓
End Call → Return to Home
```

## Revenue Model

### Rewarded Ads (Only Ad Type)
- **Placement**: Before each video call initiation
- **Duration**: 30 seconds (skippable after 30s)
- **Earning Per Ad**: $0.50 - $2.00 (varies by region and ad network)
- **Frequency**: Once per video call session
- **Network**: Google AdMob Rewarded Ads

## Monetization Formula

```
User Journey:
1. Watch Ad (30s) → +$0.50
2. Start Video Call
3. Connect with Random User
4. End Call
5. Repeat from Step 1

Target Monthly Revenue:
1000 DAU × 3 calls/day × $0.50 = $1,500/month
```

## Implementation Details

### When Ads are Shown
- **Before starting a video call**: Mandatory rewarded ad
- **Ad Network**: Google AdMob
- **Ad Unit**: Rewarded Video

### User Experience
1. User clicks "Start Video Call"
2. Ad Modal appears with 30-second countdown
3. User watches complete ad (or skips after 30s)
4. Ad completion unlocks video call
5. User automatically joins matching queue
6. System finds random user and initiates call

## Key Metrics to Track

- Ad Impressions (total ads shown)
- Ad Completion Rate (% of users who complete ads)
- Ad Revenue per user
- Ads watched per day
- Video call success rate post-ad
- User retention (repeated ad watchers)

## Important Notes

- **NO ads during calls**: Video quality is priority during active calls
- **NO ads for chat**: Only video calls require ad watching
- **Transparent pricing**: Users see $0.50 reward upfront
- **Instant payout concept**: Users earn immediately after ad completion
