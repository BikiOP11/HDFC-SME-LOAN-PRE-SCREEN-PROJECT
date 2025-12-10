# Command Reference - Copy & Paste Ready

## Terminal 1: Backend Setup & Run

\`\`\`bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (use your MongoDB URI)
# Edit server/.env with your connection details
# MONGODB_URI=your_mongodb_atlas_connection_string
# JWT_SECRET=any_random_string_you_want
# PORT=5000
# NODE_ENV=development

# Start development server (with auto-reload)
npm run dev

# Expected output:
# Server running on port 5000
# Connected to MongoDB
\`\`\`

## Terminal 2: Frontend Setup & Run

\`\`\`bash
# From root directory (NOT server folder)
# Make sure Terminal 1 is still running!

# Install dependencies
npm install

# Create .env.local file
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev

# Expected output:
# ▲ Next.js 14.0.0
# - Local: http://localhost:3000
\`\`\`

## Accessing the Application

\`\`\`
Browser URL: http://localhost:3000
Login: Use email and password you created during signup
\`\`\`

## Backend Database Commands

### See MongoDB Collections

\`\`\`bash
# From anywhere in terminal
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/sme-loan-prescreen"

# List databases
show dbs

# Use your database
use sme-loan-prescreen

# List collections
show collections

# View applications
db.applications.find().pretty()

# View users
db.users.find().pretty()

# Count total applications
db.applications.countDocuments()
\`\`\`

## Stopping the Services

\`\`\`bash
# In Terminal 1 (Backend)
# Press: Ctrl + C

# In Terminal 2 (Frontend)
# Press: Ctrl + C
\`\`\`

## Running Production Build

\`\`\`bash
# Frontend build
npm run build
npm start

# Backend production
NODE_ENV=production npm start
\`\`\`

## Reset Everything (Start Fresh)

\`\`\`bash
# Backend
cd server
rm -rf node_modules
npm install
npm run dev

# Frontend (new terminal)
rm -rf node_modules
npm install
npm run dev
\`\`\`

## Useful Testing Commands

\`\`\`bash
# Test if backend is running
curl http://localhost:5000/api

# Test with authentication
curl -X GET http://localhost:5000/api/applications \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Create test application (after login, get token)
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"applicantName": "John Doe", "loanAmount": 500000}'
\`\`\`

## Port Conflicts

\`\`\`bash
# If port 3000 is already in use
npm run dev -- -p 3001

# If port 5000 is already in use
# Edit server/.env
# Change PORT=5001
\`\`\`

## View Application Logs

\`\`\`bash
# Frontend logs appear in terminal where you ran: npm run dev
# Look for blue [v0] console messages

# Backend logs appear in terminal where you ran: npm run dev
# Look for JSON or text logs

# Browser console logs
# In browser: Press F12 → Console tab
\`\`\`

## Database Seeding

\`\`\`bash
cd server
npm run seed
\`\`\`

This creates 250 sample SME applications in your database.

---

**Quick Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- MongoDB Atlas: https://cloud.mongodb.com
