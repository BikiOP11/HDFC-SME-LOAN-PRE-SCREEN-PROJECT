# VS Code Troubleshooting Checklist

## Before You Start
- [ ] Node.js installed (`node --version` returns v16+)
- [ ] MongoDB account created (Atlas or Local)
- [ ] Project extracted and opened in VS Code
- [ ] Two terminals ready (Ctrl+Shift+`)

## Backend Won't Start

### Check 1: Dependencies installed
\`\`\`
cd server
npm list express
\`\`\`
If not found, run:
\`\`\`
npm install
\`\`\`

### Check 2: MongoDB connection
Make sure `.env` has correct MongoDB URI:
\`\`\`
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
\`\`\`

### Check 3: Port conflict
If you see "Port 5000 already in use":
\`\`\`
# Edit server/.env
PORT=5001
\`\`\`

### Check 4: Node version
\`\`\`
node --version
\`\`\`
Should be v16.0.0 or higher. If not, reinstall Node.js

### Check 5: Try restart
\`\`\`
Ctrl+C (to stop)
npm run dev (to start again)
\`\`\`

## Frontend Won't Start

### Check 1: .env.local exists
- Root folder should have `.env.local` file
- Contains: `NEXT_PUBLIC_API_URL=http://localhost:5000/api`

### Check 2: Both servers running
- Terminal 1: Backend shows "Server running on port 5000"
- Terminal 2: Frontend shows "ready - started server"

### Check 3: Clear cache
\`\`\`
rm -rf .next
npm run dev
\`\`\`

## Can't Login

### Check 1: Backend running?
Terminal 1 should show: `Server running on port 5000`

### Check 2: MongoDB connected?
Terminal 1 should show: `MongoDB connected successfully`

### Check 3: Create account first
- Click "Sign Up" button
- Create new account (test@test.com, password123)
- Then login

## API Errors (404, 500)

### Check 1: CORS Issues?
Backend logs show error? Check that `.env.local` has:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### Check 2: Wrong port?
If backend is on 5001, update `.env.local`:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5001/api
\`\`\`

### Check 3: Restart both servers
Backend: Ctrl+C, then npm run dev
Frontend: Ctrl+C, then npm run dev

## Database Issues

### Check 1: MongoDB Atlas
- Go to mongodb.com/cloud/atlas
- Check cluster is running (green circle)
- Check IP whitelist includes your IP (or 0.0.0.0)

### Check 2: Connection string
Terminal shows "MongoDB connection failed"?
- Copy connection string from MongoDB Atlas again
- Make sure to replace \<password\> with actual password
- No special characters causing issues? If yes, use URL encoding

### Check 3: Create sample data
\`\`\`
cd server
npm run seed
\`\`\`
This creates 250 test applications

## Cannot Find Files

### Missing server/models?
\`\`\`
ls server/models/
\`\`\`
Should show: Application.js, User.js

### Missing routes?
\`\`\`
ls server/routes/
\`\`\`
Should show: applications.js, auth.js

## Terminal Issues

### How to open second terminal?
1. Click the + button next to terminal tab
2. Or press Ctrl+Shift+`

### How to switch terminals?
Click the terminal name at bottom (Terminal 1, Terminal 2)

### How to clear terminal?
\`\`\`
clear
\`\`\`

## Still Stuck?

1. Delete node_modules and reinstall:
\`\`\`
cd server
rm -rf node_modules
npm install
cd ..
rm -rf node_modules
npm install
\`\`\`

2. Check all .env files are created in correct locations:
   - `server/.env` (backend config)
   - `.env.local` (frontend config)

3. Make sure MongoDB is set up:
   - Either MongoDB Atlas account with cluster
   - Or MongoDB installed locally

4. Restart VS Code completely

## Quick Command Reference

| Task | Command |
|------|---------|
| Install backend deps | `cd server && npm install` |
| Start backend | `cd server && npm run dev` |
| Install frontend deps | `npm install` |
| Start frontend | `npm run dev` |
| Seed sample data | `cd server && npm run seed` |
| Stop server | `Ctrl+C` |
| Open new terminal | `Ctrl+Shift+`` |
