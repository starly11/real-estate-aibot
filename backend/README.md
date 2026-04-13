# Prestige Realty Backend

## One-time Setup

### 1. MongoDB Atlas (free)
1. Go to mongodb.com/atlas and create a free account.
2. Create a free cluster (M0).
3. Create a database user with username/password.
4. Whitelist all IPs: `0.0.0.0/0` (required for Render).
5. Copy the connection string and paste as `MONGODB_URI` in `.env`.

### 2. Google Gemini API (free)
1. Go to aistudio.google.com/app/apikey.
2. Click "Create API Key".
3. Copy the key and paste as `GEMINI_API_KEY` in `.env`.
4. Free tier: 1500 requests/day.

### 3. CallMeBot WhatsApp (free)
1. Save this number in WhatsApp: `+34 644 59 87 16` (name it "CallMeBot").
2. Send this exact message: "I allow callmebot to send me messages".
3. Wait for reply and get your API key.
4. Set `CALLMEBOT_PHONE` to your WhatsApp number with country code (no + sign).
5. Set `CALLMEBOT_API_KEY` to the key from the reply.

### 4. Create Admin Account
Run:
```
npm run seed
```

### 5. Run Locally
```
npm run dev
```

### 6. Deploy to Render
1. Push backend to GitHub.
2. Go to render.com -> New Web Service -> connect GitHub repo.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Add all environment variables in Render dashboard.
6. Deploy.

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/chat | No | Send chatbot message |
| GET | /api/chat/session/:id | No | Get conversation |
| POST | /api/auth/login | No | Admin login |
| GET | /api/auth/verify | JWT | Verify token |
| GET | /api/leads | JWT | Get all leads |
| GET | /api/leads/export/csv | JWT | Download CSV |
| GET | /api/leads/:id | JWT | Get single lead |
| PATCH | /api/leads/:id | JWT | Update lead status |
| GET | /health | No | Health check |

## Demo Credentials
Email: admin@prestige.com  
Password: demo1234
