# VS Code Quick Start (Copy & Paste)

## 1. Download & Open
1. Download ZIP from v0
2. Extract folder
3. Open in VS Code

## 2. Terminal 1: Backend Setup
\`\`\`bash
cd server
npm install
\`\`\`

Create file: `server/.env`
\`\`\`
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/sme-loan-prescreen
JWT_SECRET=my_secret_key
PORT=5000
NODE_ENV=development
\`\`\`

Get MongoDB URI from: https://mongodb.com/cloud/atlas

Then run:
\`\`\`bash
npm run dev
\`\`\`

Expected: `Server running on port 5000`

## 3. Terminal 2: Frontend Setup (Open new terminal: Ctrl+Shift+`)
\`\`\`bash
cd ..
npm install
\`\`\`

Create file: `.env.local` (in root, same level as app/ folder)
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

Then run:
\`\`\`bash
npm run dev
\`\`\`

Expected: `ready - started server on 0.0.0.0:3000`

## 4. Open Browser
→ http://localhost:3000

## 5. Sign Up & Login
- Click "Sign Up"
- Create account
- Login and start screening applications

## Done! 

Both servers running = Application works

| Terminal | Server | Status |
|----------|--------|--------|
| Terminal 1 | Backend (Express) | Running on port 5000 |
| Terminal 2 | Frontend (React) | Running on port 3000 |

Open http://localhost:3000 in your browser!
