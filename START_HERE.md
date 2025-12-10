# SME Loan Pre-Screen MERN Application - START HERE

Welcome! This is your complete MERN stack (MongoDB, Express, React, Node.js) application for SME loan pre-screening.

---

## What You Have

A production-ready application with:
- **React Frontend** - Modern dashboard with Tailwind CSS
- **Express Backend** - RESTful API with MongoDB
- **Complete Documentation** - Setup, deployment, GitHub guides
- **200+ Sample Applications** - Ready to test
- **Authentication System** - Secure JWT-based login

---

## Quick Start (Choose One)

### Option 1: Run Locally (Recommended First)

**Terminal 1 - Backend:**
\`\`\`bash
cd server
npm install
cp .env.example .env
# Edit .env with MongoDB URI
npm run dev
\`\`\`
Expected: `Server running on port 5000`

**Terminal 2 - Frontend:**
\`\`\`bash
npm install
cp .env.local.example .env.local
npm run dev
\`\`\`
Expected: `ready - started server on 0.0.0.0:3000`

Visit: `http://localhost:3000`

**Need MongoDB?** Get free tier at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)

---

### Option 2: Upload to GitHub

Follow **GITHUB_UPLOAD_GUIDE.md** (5 minutes):

1. Create GitHub account
2. Create repository
3. Run git commands
4. Done! Your code is live

---

### Option 3: Deploy to Production

Follow **DEPLOYMENT.md** to deploy to:
- Frontend: Vercel (free, automatic)
- Backend: Railway, Render, or Heroku
- Database: MongoDB Atlas (free tier)

---

## Documentation Guide

| Document | Purpose | Read When |
|----------|---------|-----------|
| **README.md** | Project overview | First time |
| **GITHUB_UPLOAD_GUIDE.md** | Upload to GitHub | Ready to share |
| **DEPLOYMENT.md** | Deploy to production | Ready for live |
| **MERN_SETUP.md** | Detailed technical setup | Need deeper help |
| **CONTRIBUTING.md** | How to add features | Working with team |
| **SECURITY.md** | Security best practices | Before deploying |

---

## File Structure Explained

\`\`\`
├── app/                    # React Frontend (Next.js)
│   ├── page.tsx           # Main dashboard
│   ├── layout.tsx         # App wrapper
│   └── globals.css        # Styles
├── components/            # React components
├── lib/                   # Utilities & hooks
├── server/                # Express Backend
│   ├── models/           # Database schemas
│   ├── routes/           # API endpoints
│   ├── controllers/      # Business logic
│   └── server.js         # Main server
├── .env.local.example    # Frontend config template
├── server/.env.example   # Backend config template
└── Documentation files
\`\`\`

---

## Environment Setup

### Frontend (.env.local)
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### Backend (.env)
\`\`\`
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
PORT=5000
\`\`\`

Get MongoDB URI free: [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)

---

## Next Steps (In Order)

1. **Run locally** to test (follow "Quick Start" above)
2. **Explore the code** - Understand structure
3. **Add features** - Customize for your needs
4. **Upload to GitHub** - Follow GITHUB_UPLOAD_GUIDE.md
5. **Deploy to production** - Follow DEPLOYMENT.md
6. **Share with team** - Give them GitHub URL

---

## Common Tasks

### I want to...

**Add a new feature**
1. Create branch: `git checkout -b feature/name`
2. Make changes
3. Test locally
4. Push: `git push origin feature/name`
5. Create Pull Request on GitHub

**Change styling**
- Edit files in `components/` or `app/globals.css`
- Uses Tailwind CSS
- See changes live with `npm run dev`

**Add more sample data**
\`\`\`bash
cd server
npm run seed
\`\`\`

**See API docs**
- All endpoints in `server/routes/`
- Each endpoint has request/response examples

**Fix a bug**
1. Create branch: `git checkout -b fix/bug-name`
2. Debug locally with console.log
3. Test fix
4. Push to GitHub
5. Create Pull Request

---

## Troubleshooting

### MongoDB Connection Error
- Check .env MONGODB_URI is correct
- Verify account on MongoDB Atlas
- Check IP is whitelisted

### Port Already in Use
- Change PORT in server/.env (try 5001)
- Or kill existing process using port

### Frontend Can't Reach Backend
- Verify backend is running: `http://localhost:5000`
- Check NEXT_PUBLIC_API_URL in .env.local

### Module Not Found
\`\`\`bash
rm -rf node_modules
npm install
\`\`\`

---

## Database

### MongoDB Atlas (Free Cloud Database)

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster (M0 free)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Paste in `server/.env` as `MONGODB_URI`

### Seed Sample Data
\`\`\`bash
cd server
npm run seed
\`\`\`

Adds 250 SME applications ready to test!

---

## Security Checklist

Before going live:

- [ ] Change JWT_SECRET to something random
- [ ] Never commit .env files (only .env.example)
- [ ] Use strong password for MongoDB
- [ ] Enable HTTPS on production
- [ ] Set NODE_ENV=production
- [ ] Whitelist MongoDB IP
- [ ] Update all dependencies

---

## Useful Commands

\`\`\`bash
# Installation
npm install                      # Install frontend deps
npm --prefix server install      # Install backend deps
npm run install-all              # Both at once

# Development
npm run dev                       # Start frontend (port 3000)
cd server && npm run dev          # Start backend (port 5000)

# Building
npm run build                     # Build for production
npm start                         # Run production build

# Database
cd server && npm run seed         # Add sample data
mongodump --uri "your_uri" --out ./backup  # Backup data

# Git
git add .                         # Stage all changes
git commit -m "message"           # Create commit
git push origin main              # Upload to GitHub
git pull origin main              # Get latest changes
\`\`\`

---

## Support Resources

- **Setup Help** - See MERN_SETUP.md
- **Deployment Help** - See DEPLOYMENT.md
- **GitHub Help** - See GITHUB_UPLOAD_GUIDE.md
- **Security Help** - See SECURITY.md
- **Contributing** - See CONTRIBUTING.md

---

## What People Do With This

- Deploy as SaaS for banks
- Customize for their specific loans
- Add multi-user support
- Integrate with existing systems
- Add payment processing
- Build mobile app from API

---

## Technology Stack

**Frontend**: Next.js, React, TypeScript, Tailwind CSS, Shadcn UI
**Backend**: Node.js, Express, MongoDB, Mongoose
**Auth**: JWT tokens, bcryptjs
**Deploy**: Vercel, Railway/Render, MongoDB Atlas

---

## License

MIT - Use freely for commercial and personal projects

---

## Questions?

1. Check the relevant documentation file
2. Search browser console for errors
3. Review code comments
4. Check MongoDB and backend logs

---

## Next Action

Choose one:

✅ **Run Locally** → Terminal: `npm run install-all`, then start both servers
✅ **Upload to GitHub** → Open GITHUB_UPLOAD_GUIDE.md
✅ **Deploy Live** → Open DEPLOYMENT.md

**Get started now! 🚀**
