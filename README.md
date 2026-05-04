# Analytics Tracker

Open-source website analytics dashboard. Privacy-focused, GDPR-compliant, no cookie consent needed.

## Features

- 📊 Real-time pageview tracking
- 👥 Unique visitors & sessions
- 📈 Traffic over time (hourly, daily)
- 🔗 Referrer sources
- 🌍 Geographic data
- 📱 Device breakdown
- 🌐 Top pages

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Vercel Serverless Functions
- **Database**: Firebase Firestore

## Setup

### 1. Deploy to Vercel

```bash
cd analytics-tracker
npm install
npm run build
vercel
```

### 2. Configure Firebase

Create a Firebase project and enable Firestore Database.

### 3. Add Environment Variables

In Vercel, add:

```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### 4. Add Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /analytics/{document} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if false;
    }
  }
}
```

## Integrate with Your Website

Add this to your website's `<head>`:

```html
<script>
  window.ANALYTICS_URL = 'https://your-analytics-domain.vercel.app';
  window.ANALYTICS_WEBSITE_ID = 'your-website-id';
</script>
<script src="https://your-analytics-domain.vercel.app/script.js" defer></script>
```

## Dashboard

Access your dashboard at: `https://your-analytics-domain.vercel.app`

Features:
- Select website to view
- Filter by time period (24h, 7d, 30d, 90d)
- View real-time stats
- Export data

## Privacy

- No cookies required
- GDPR compliant
- No personal data collected
- Visitors identified by anonymous session ID

## API Endpoints

### Track Pageview
```
POST /api/track
```

### Get Stats
```
GET /api/stats?websiteId=xxx&period=30d
```

## License

MIT
