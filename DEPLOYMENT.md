# Production Deployment Guide

## Quick Deployment Overview

This guide covers deploying your SME Loan Pre-Screen application to production.

## Frontend Deployment (Vercel - Recommended)

### Step 1: Connect GitHub to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel auto-detects Next.js configuration

### Step 2: Set Environment Variables
In Vercel dashboard, go to Settings > Environment Variables:
\`\`\`
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
\`\`\`

### Step 3: Deploy
Click "Deploy" - Your app goes live automatically!

### Step 4: Custom Domain (Optional)
Settings > Domains > Add your custom domain

---

## Backend Deployment

### Option A: Railway (Easiest)

1. Go to [railway.app](https://railway.app)
2. Click "Create new project" > "Deploy from GitHub"
3. Select your repository
4. Configure:
   - Select `server` directory
   - Add environment variables:
     - `JWT_SECRET`: Generate random string
     - `NODE_ENV`: production

5. Railway auto-provisions MongoDB and deploys

6. Get Backend URL from Railway dashboard

### Option B: Render

1. Go to [render.com](https://render.com)
2. Create new "Web Service"
3. Connect GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node

5. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas URI
   - `JWT_SECRET`: Generate random string
   - `NODE_ENV`: production

6. Deploy

### Option C: Heroku

1. Install Heroku CLI: `npm install -g heroku`
2. Login: `heroku login`
3. Create app: `heroku create sme-loan-backend`
4. Set environment variables:
   \`\`\`bash
   heroku config:set JWT_SECRET=your_random_secret
   heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
   heroku config:set NODE_ENV=production
   \`\`\`
5. Deploy: `git push heroku main`

---

## MongoDB Atlas Setup (Database)

### Create Free Tier Cluster

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create account or sign in
3. Click "Create Deployment" > Select "M0 Free"
4. Choose region close to your users
5. Create cluster

### Get Connection String

1. Click "Connect"
2. Select "Drivers"
3. Copy connection string
4. Replace `<username>` and `<password>`
5. Use as `MONGODB_URI` in backend .env

### Security Setup

1. **Network Access**: 
   - Add your backend server IP
   - Or allow from anywhere (0.0.0.0/0) for testing

2. **Database User**:
   - Create user with strong password
   - Use in connection string

---

## After Deployment Checklist

- [ ] Frontend loads at `your-domain.vercel.app`
- [ ] Backend responds at backend URL
- [ ] Login form works
- [ ] Can create/view applications
- [ ] Documents upload successfully
- [ ] Database stores data correctly
- [ ] SSL/HTTPS enabled
- [ ] No console errors in browser

---

## Update Backend URL in Frontend

Once backend is deployed, update frontend:

1. Go to Vercel dashboard
2. Select your project
3. Settings > Environment Variables
4. Update `NEXT_PUBLIC_API_URL`:
   \`\`\`
   https://your-backend-url.com/api
   \`\`\`
5. Redeploy

---

## Monitoring & Logs

### View Logs

**Railway**: Dashboard > Logs tab

**Render**: Services > Logs tab

**Heroku**: 
\`\`\`bash
heroku logs --tail
\`\`\`

### Monitor Performance

**Vercel Analytics**: Dashboard > Analytics

**Application Errors**: Check browser console

---

## Troubleshooting Deployment

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` before deploying |
| "MONGODB_URI not set" | Add to environment variables |
| "Frontend can't reach backend" | Update `NEXT_PUBLIC_API_URL` |
| "502 Bad Gateway" | Check backend logs, restart service |
| "CORS error" | Add frontend URL to CORS in backend |

---

## Keeping Updated

\`\`\`bash
# Pull latest changes
git pull origin main

# Rebuild locally to test
npm run build && npm run start

# Push to main (auto-deploys)
git push origin main
\`\`\`

---

## Security Checklist

- [ ] JWT_SECRET is strong (>32 characters)
- [ ] Environment variables are set in production
- [ ] MongoDB IP whitelist is configured
- [ ] HTTPS/SSL enabled
- [ ] NODE_ENV=production
- [ ] No sensitive data in logs
- [ ] Database backups enabled
- [ ] Rate limiting configured

---

## Need Help?

1. Check deployment platform's documentation
2. Review backend logs for errors
3. Verify environment variables are set
4. Test locally before pushing
