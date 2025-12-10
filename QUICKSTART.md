# SME Loan Pre-Screen - Quick Start Guide (5 Minutes)

## Prerequisites Check

Before starting, ensure you have:
- Node.js (v16+) installed
- MongoDB Atlas account (free tier at mongodb.com)
- Terminal/Command Prompt access

## Step-by-Step Setup

### STEP 1: Get MongoDB Connection String (2 min)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Click "Connect" on your cluster
4. Choose "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://user:password@cluster.mongodb.net/mydb`)

### STEP 2: Setup Backend (1.5 min)

**In Terminal:**

\`\`\`bash
cd server
npm install
\`\`\`

**Create `server/.env` file:**

\`\`\`
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/sme-loan-prescreen
JWT_SECRET=my_super_secret_key_12345_change_this_in_production
PORT=5000
NODE_ENV=development
\`\`\`

Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your MongoDB Atlas credentials.

**Start backend:**

\`\`\`bash
npm run dev
\`\`\`

You should see: `Server running on port 5000`

### STEP 3: Setup Frontend (1.5 min)

**In a NEW Terminal (keep backend running):**

\`\`\`bash
npm install
\`\`\`

**Create `.env.local` file in root directory:**

\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

**Start frontend:**

\`\`\`bash
npm run dev
\`\`\`

You should see: `ready - started server on 0.0.0.0:3000`

### STEP 4: Access Application

1. Open browser: http://localhost:3000
2. You'll see the login page
3. Click "Don't have an account? Sign up"
4. Create a new account with any email/password
5. Login and start managing applications!

## Verify Everything Works

### Test Backend API

\`\`\`bash
curl http://localhost:5000/api/applications
\`\`\`

Should return: `{"message":"Unauthorized"}` (this is correct - it means the API is working)

### Test Frontend

Go to http://localhost:3000 - should see login page

## Sample Data

After logging in, the system has 250 sample applications ready to screen.

Filter by:
- **Status**: Ready for Appraisal, Conditional Approval, On Hold, Rejected
- **Industry**: Manufacturing, Services, Retail, etc.
- **Search**: By applicant ID or name

## Troubleshooting

### Backend won't start
\`\`\`bash
# Check if port 5000 is already in use
# Change PORT in .env to 5001

# Verify MongoDB URI is correct
# Test connection: mongosh "your_connection_string"
\`\`\`

### Frontend won't connect to backend
\`\`\`
# Check NEXT_PUBLIC_API_URL in .env.local
# Should be: http://localhost:5000/api
# Restart frontend after changing .env.local
\`\`\`

### "Cannot find module" error
\`\`\`bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
\`\`\`

## Next Steps

1. Explore the dashboard
2. Click on applications to see details
3. Track document submissions
4. View eligibility assessments
5. Check out MERN_SETUP.md for deployment info

## Files You Created

\`\`\`
.env.local                    # Frontend config
server/.env                   # Backend config
\`\`\`

Keep these files safe and never commit to Git!

---

**Common Ports:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: Uses cloud (no local port needed)

**Support:**
See MERN_SETUP.md for detailed troubleshooting
