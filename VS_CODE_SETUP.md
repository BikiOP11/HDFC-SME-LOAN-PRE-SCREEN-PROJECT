# How to Run SME Loan Pre-Screen in VS Code

## Step 1: Download the Project
1. Click "Download ZIP" (top right of v0)
2. Extract the ZIP file to your computer
3. Open the extracted folder in VS Code

## Step 2: Install Node.js (if not already installed)
1. Download from https://nodejs.org (LTS version)
2. Install it (default settings are fine)
3. Verify installation:
   \`\`\`
   node --version
   npm --version
   \`\`\`

## Step 3: Setup MongoDB (Choose One Option)

### Option A: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a free cluster
4. Click "Connect" → "Drivers" → "Node.js"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/database`)
6. Save this for later

### Option B: MongoDB Local (Desktop)
1. Download MongoDB Community Edition: https://www.mongodb.com/try/download/community
2. Install it
3. Connection string will be: `mongodb://localhost:27017/sme-loan-prescreen`

## Step 4: Setup Backend

### In VS Code Terminal:

**Step 4a: Navigate to server folder**
\`\`\`
cd server
\`\`\`

**Step 4b: Install dependencies**
\`\`\`
npm install
\`\`\`

**Step 4c: Create .env file**
- Right-click in the `server` folder
- Create new file: `.env`
- Paste this (replace with your MongoDB connection):
\`\`\`
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/sme-loan-prescreen
JWT_SECRET=my_super_secret_jwt_key_12345
PORT=5000
NODE_ENV=development
\`\`\`

**Step 4d: Start backend server**
\`\`\`
npm run dev
\`\`\`

Expected output:
\`\`\`
Server running on port 5000
MongoDB connected successfully
\`\`\`

Keep this terminal open!

## Step 5: Setup Frontend

### Open NEW Terminal in VS Code (Ctrl+Shift+`)

**Step 5a: Go back to root folder**
\`\`\`
cd ..
\`\`\`

**Step 5b: Install dependencies**
\`\`\`
npm install
\`\`\`

**Step 5c: Create .env.local file**
- Right-click in root folder (same level as app/ and server/)
- Create new file: `.env.local`
- Paste this:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

**Step 5d: Start frontend**
\`\`\`
npm run dev
\`\`\`

Expected output:
\`\`\`
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
\`\`\`

## Step 6: Open Application

1. Open browser → http://localhost:3000
2. Click "Sign Up"
3. Create an account (email can be fake like: test@test.com)
4. Login with your credentials
5. View the dashboard with 250 sample SME applications

## Your VS Code Setup Should Look Like This

\`\`\`
┌─────────────────────────────────────────┐
│ VS CODE                                 │
│ ┌──────────────────────────────────────┐│
│ │ EXPLORER (Left Panel)                ││
│ │ ├── app/                             ││
│ │ ├── components/                      ││
│ │ ├── lib/                             ││
│ │ ├── server/                          ││
│ │ │   ├── models/                      ││
│ │ │   ├── routes/                      ││
│ │ │   └── .env (CREATE THIS)           ││
│ │ ├── .env.local (CREATE THIS)         ││
│ │ └── ...                              ││
│ └──────────────────────────────────────┘│
│                                          │
│ TERMINAL 1 (Bottom - Backend)           │
│ $ cd server && npm run dev              │
│ Server running on port 5000             │
│                                          │
│ TERMINAL 2 (Bottom - Frontend)          │
│ $ npm run dev                           │
│ ready - started server on 3000          │
│                                          │
└─────────────────────────────────────────┘
\`\`\`

## Terminal Setup Instructions

1. First terminal is already open (default)
2. To open second terminal: Press `Ctrl + Shift + `` (backtick)
3. You'll have two terminals side by side:
   - Terminal 1: Run backend (`cd server && npm run dev`)
   - Terminal 2: Run frontend (`npm run dev`)

## Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:**
\`\`\`
cd server
npm install
\`\`\`

### Issue: "Port 5000 already in use"
**Solution:**
- Edit `server/.env`
- Change `PORT=5000` to `PORT=5001`

### Issue: "MongoDB connection failed"
**Solution:**
- Check your MongoDB URI in `.env`
- Make sure you replaced with actual credentials
- Test connection with MongoDB Compass (free tool)

### Issue: Frontend can't connect to backend
**Solution:**
- Make sure backend is running (Terminal 1 shows "Server running on port 5000")
- Check `.env.local` has `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
- Both servers must be running simultaneously

### Issue: "npm: command not found"
**Solution:**
- Node.js not installed properly
- Restart VS Code after installing Node.js

## File Structure Reminder

\`\`\`
your-project/
├── server/                    # Backend
│   ├── models/               # Database schemas (Application.js, User.js)
│   ├── controllers/          # Business logic
│   ├── routes/               # API endpoints
│   ├── middleware/           # Authentication
│   ├── .env                  # CREATE THIS - Backend config
│   ├── server.js             # Main server file
│   └── package.json
├── app/                      # Frontend
│   ├── page.tsx              # Main dashboard
│   └── layout.tsx
├── components/               # React components
├── lib/                      # Utilities
├── .env.local                # CREATE THIS - Frontend config
└── package.json
\`\`\`

## What Happens When You Login

1. You enter email and password on frontend
2. Frontend sends to backend API: `POST /api/auth/register` or `/api/auth/login`
3. Backend checks MongoDB database
4. Backend sends back JWT token
5. Frontend stores token in localStorage
6. You're logged in - can view all applications

## Sample Login Credentials

After running `npm run seed` in server folder:
- Email: officer@hdfc.com
- Password: password123

Or create your own by clicking "Sign Up"

## Next Steps After Running

1. View dashboard with 250 sample applications
2. Filter by status (Ready for Appraisal, etc.)
3. Click any application to see details
4. Check document requirements
5. View eligibility assessment

Enjoy your SME Loan Pre-Screen dashboard!
