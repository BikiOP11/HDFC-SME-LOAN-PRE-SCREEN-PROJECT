# SME Loan Pre-Screen - MERN Stack Setup Guide

This is a complete MERN (MongoDB, Express, React, Node.js) stack application for SME loan pre-screening.

## Architecture Overview

- **Frontend**: Next.js React app (runs in v0 preview)
- **Backend**: Node.js + Express server
- **Database**: MongoDB (MongoDB Atlas or local)
- **Authentication**: JWT-based authentication

## Backend Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn

### Step 1: Backend Installation

\`\`\`bash
cd server
npm install
\`\`\`

### Step 2: Environment Configuration

Create a `.env` file in the `server/` directory:

\`\`\`
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sme-loan-prescreen
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
\`\`\`

**Important**: Replace the MongoDB URI with your own connection string from MongoDB Atlas.

### Step 3: Start Backend Server

\`\`\`bash
# Development (with hot reload)
npm run dev

# Production
npm start
\`\`\`

The backend will run on `http://localhost:5000`

## Frontend Setup

### Step 1: Configure API URL

Create a `.env.local` file in the root directory:

\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

### Step 3: Run Frontend

\`\`\`bash
npm run dev
\`\`\`

The frontend will run on `http://localhost:3000`

## Database Schema

### Application Collection

\`\`\`javascript
{
  applicantId: String (unique),
  applicantName: String,
  email: String,
  phoneNumber: String,
  businessName: String,
  industry: String,
  loanAmount: Number,
  category: String,
  documents: {
    kyc: { submitted: Boolean, submittedDate: Date, fileName: String },
    incomeProof: { submitted: Boolean, submittedDate: Date, fileName: String },
    businessProof: { submitted: Boolean, submittedDate: Date, fileName: String }
  },
  status: String,
  assessmentNotes: String,
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

### User Collection

\`\`\`javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  role: String, // "officer", "manager", "admin"
  branch: String,
  createdAt: Date
}
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user (requires token)

### Applications
- `GET /api/applications` - Get all applications (with filters)
- `GET /api/applications/:id` - Get single application
- `POST /api/applications` - Create new application
- `PUT /api/applications/:id` - Update application
- `PUT /api/applications/:id/document` - Update document status
- `GET /api/applications/stats` - Get statistics

## Default Test Credentials

After running the backend, you can register a new user or use:

\`\`\`
Email: officer@hdfc.com
Password: password123
\`\`\`

## Status Workflow

Applications are automatically assigned statuses based on document submission:

- **Rejected**: KYC not submitted
- **Ready for Appraisal**: All documents (KYC, Income, Business Proof) submitted
- **Conditional Approval**: KYC + Income Proof submitted, Business Proof pending
- **On Hold**: Missing key documents

## Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Add a `Procfile`:
\`\`\`
web: node server/server.js
\`\`\`

2. Set environment variables on your hosting platform

3. Deploy using Git push or platform CLI

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set `NEXT_PUBLIC_API_URL` environment variable to your backend URL
4. Deploy

## Troubleshooting

### Connection Issues
- Verify MongoDB connection string is correct
- Check that backend server is running on port 5000
- Ensure CORS is properly configured

### Authentication Issues
- Clear localStorage and try logging in again
- Check JWT_SECRET matches between frontend and backend
- Verify token is being sent in Authorization header

### API Not Working
- Check NEXT_PUBLIC_API_URL in .env.local
- Verify backend is running: `curl http://localhost:5000/api/health`
- Check browser console for detailed error messages

## Development Tips

### Adding New Features

1. **Backend**: Add routes in `server/routes/`, logic in `server/controllers/`
2. **Database**: Update MongoDB schema in `server/models/`
3. **Frontend**: Create hooks in `lib/hooks/`, components in `components/`
4. **API Client**: Add methods to `lib/api-client.ts`

### Hot Reload

- **Backend**: Use `npm run dev` for auto-reload with nodemon
- **Frontend**: Next.js automatically refreshes on file changes

## Security Notes

- Always use environment variables for sensitive data
- Never commit `.env` files to Git
- Use strong JWT_SECRET in production
- Implement rate limiting on production APIs
- Use HTTPS in production
- Validate all user inputs on backend
