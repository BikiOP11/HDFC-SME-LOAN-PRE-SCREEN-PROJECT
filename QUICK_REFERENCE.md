# Quick Reference Guide

## Common Commands

### Start Backend
\`\`\`bash
cd server
npm install
npm run dev
\`\`\`

### Start Frontend
\`\`\`bash
npm install
npm run dev
\`\`\`

### Build Frontend
\`\`\`bash
npm run build
npm run start
\`\`\`

## Database Connection

### Local MongoDB
\`\`\`
mongodb://localhost:27017/sme-loan-prescreen
\`\`\`

### MongoDB Atlas Cloud
\`\`\`
mongodb+srv://username:password@cluster.mongodb.net/sme-loan-prescreen
\`\`\`

## Test Login
1. Register a new user through the UI
2. Email: any@email.com
3. Password: any password
4. Login with those credentials

## Adding Sample Data

To populate with sample applications:

\`\`\`bash
cd server
node scripts/seed-data.js
\`\`\`

## Troubleshooting

### Backend won't start
- Check port 5000 is not in use: `lsof -i :5000`
- Verify MongoDB connection string in .env
- Check Node.js version: `node --version`

### Frontend won't connect to backend
- Verify NEXT_PUBLIC_API_URL in .env.local
- Check backend is running: curl http://localhost:5000/api/health
- Check browser console for CORS errors

### Login not working
- Verify JWT_SECRET is same in frontend and backend
- Check user exists in MongoDB
- Clear localStorage and try again

### Database errors
- Verify MongoDB is running
- Check connection string format
- Ensure database user has correct permissions

## File Structure for New Features

### Add a new API endpoint
1. Create controller in `server/controllers/`
2. Create/update route in `server/routes/`
3. Add method to `lib/api-client.ts`
4. Create hook in `lib/hooks/`
5. Create component in `components/`

### Update database schema
1. Modify model in `server/models/`
2. Update MongoDB collection (manual or migration)
3. Update API controller logic
4. Update frontend types if using TypeScript
