# SME Loan Pre-Screen Application

A complete **MERN** (MongoDB, Express, React, Node.js) stack application for screening and managing SME (Small and Medium Enterprise) loan applications with focus on **right-first-time approvals**.

Built for HDFC Bank's Advantage Assam 2.0 initiative to improve loan application processing efficiency.

## Features

- **User Authentication** - Secure JWT-based authentication with password hashing
- **Application Dashboard** - Real-time filtering and search across 250+ SME applications
- **Document Tracking** - Track KYC, Income Proof, and Business Proof submission status
- **Automatic Eligibility Assessment** - Intelligent workflow automation
- **Status-Based Management** - Ready for Appraisal → Conditional Approval → On Hold → Rejected
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Professional Banking UI** - Built with Tailwind CSS and Shadcn components

## Quick Start (5 Minutes)

### Prerequisites
- Node.js v16+ ([Download](https://nodejs.org))
- MongoDB Atlas account ([Free Tier](https://mongodb.com/cloud/atlas))
- Git ([Download](https://git-scm.com))

### Installation

\`\`\`bash
# 1. Clone repository
git clone https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
cd sme-loan-prescreen

# 2. Install dependencies
npm run install-all

# 3. Configure environment
# Backend
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Frontend
cd ..
cp .env.local.example .env.local
\`\`\`

### Running Locally

**Terminal 1 - Backend:**
\`\`\`bash
cd server
npm run dev
# Expected: Server running on port 5000
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
npm run dev
# Expected: ready - started server on 0.0.0.0:3000
\`\`\`

**Terminal 3 - Seed Data (Optional):**
\`\`\`bash
cd server
npm run seed
\`\`\`

Visit `http://localhost:3000` and sign up to start!

## MongoDB Setup (Free)

1. Go to [MongoDB Atlas](https://mongodb.com/cloud/atlas)
2. Create free account → Create cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Paste into `server/.env` as `MONGODB_URI`

Example:
\`\`\`
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sme-loan-prescreen
\`\`\`

## Project Structure

\`\`\`
├── app/                              # Next.js app directory
│   ├── page.tsx                     # Main dashboard
│   ├── layout.tsx                   # Root layout with theme
│   └── globals.css                  # Global styles & design tokens
├── components/
│   ├── login-form.tsx               # Authentication
│   ├── application-list.tsx         # Application table with filters
│   ├── application-detail-view.tsx  # Detailed view
│   ├── document-checklist.tsx       # Document tracking
│   ├── eligibility-assessment.tsx   # Status assessment
│   └── ui/                          # Shadcn UI library
├── lib/
│   ├── api-client.ts                # API client with auth
│   ├── hooks/
│   │   ├── use-auth.ts              # Auth state management
│   │   └── use-applications.ts      # Application data fetching
│   └── utils.ts                     # Utility functions
├── server/
│   ├── models/
│   │   ├── Application.js           # Application schema
│   │   └── User.js                  # User schema
│   ├── controllers/
│   │   ├── applicationController.js # Application CRUD
│   │   └── authController.js        # Auth logic
│   ├── routes/
│   │   ├── applications.js          # App endpoints
│   │   └── auth.js                  # Auth endpoints
│   ├── middleware/
│   │   └── auth.js                  # JWT verification
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── scripts/
│   │   └── seed-data.js             # Sample data generator
│   └── server.js                    # Express entry point
└── Documentation/
    ├── GITHUB_UPLOAD_GUIDE.md       # GitHub setup
    ├── MERN_SETUP.md                # Detailed setup
    └── DEPLOYMENT.md                # Production guide
\`\`\`

## Technology Stack

### Frontend
- **Next.js 14+** - React framework with server components
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **Shadcn UI** - High-quality React components
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend
- **Node.js + Express** - Server runtime
- **MongoDB + Mongoose** - NoSQL database
- **JWT** - Secure authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin requests

### Deployment
- **Frontend** - Vercel (automatic deployment)
- **Backend** - Railway, Render, or Heroku
- **Database** - MongoDB Atlas (free tier)

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | List all applications with filters |
| GET | `/api/applications/:id` | Get application details |
| POST | `/api/applications` | Create new application |
| PUT | `/api/applications/:id` | Update application |
| PUT | `/api/applications/:id/document` | Update document status |
| GET | `/api/applications/stats` | Get dashboard statistics |

## Application Status Workflow

Applications automatically transition through statuses based on document submission:

\`\`\`
Rejected (KYC missing)
    ↓
On Hold (Missing income/business proof)
    ↓
Conditional Approval (KYC + Income, awaiting business proof)
    ↓
Ready for Appraisal (All documents submitted)
\`\`\`

## Document Requirements

Each application requires:
- **KYC Documents** - Identity, address proof, PAN card
- **Income Proof** - Salary slips, ITR, bank statements
- **Business Proof** - Registration certificate, business license

## Configuration

### Frontend Environment (.env.local)
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### Backend Environment (.env)
\`\`\`env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/sme-loan-prescreen
JWT_SECRET=your_secret_key_change_this
PORT=5000
NODE_ENV=development
\`\`\`

## Development

### Backend with Hot Reload
\`\`\`bash
cd server
npm run dev  # Requires nodemon
\`\`\`

### Frontend Development
\`\`\`bash
npm run dev
\`\`\`

### Build for Production
\`\`\`bash
# Frontend
npm run build
npm start

# Backend - Set NODE_ENV=production in .env
\`\`\`

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete production deployment instructions to Vercel, Railway, and MongoDB Atlas.

### Quick Deploy to Vercel (Frontend)
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

## Security Best Practices

- JWT tokens expire after 7 days
- Passwords are hashed using bcrypt
- All API routes require authentication
- Environment variables stored securely (never in git)
- CORS restricted to frontend domain
- MongoDB connection strings never hardcoded

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Check MONGODB_URI in .env, verify network access |
| "Port 5000 already in use" | Change PORT in .env or kill process |
| Frontend can't reach backend | Verify NEXT_PUBLIC_API_URL in .env.local |
| Module not found errors | Delete node_modules and run npm install |
| Login not working | Ensure backend is running on correct port |

See [MERN_SETUP.md](./MERN_SETUP.md) for more help.

## Sample Data

Seed 250 sample SME applications:
\`\`\`bash
cd server
npm run seed
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](./LICENSE) file for details

## Support

For issues or questions:
1. Check [MERN_SETUP.md](./MERN_SETUP.md) - Detailed setup guide
2. Review [DEPLOYMENT.md](./DEPLOYMENT.md) - Production deployment
3. Check browser console for error messages
4. Open an issue on GitHub with error details

## Acknowledgments

- HDFC Bank - Advantage Assam 2.0 initiative
- MongoDB - Database platform
- Vercel - Frontend hosting
- Shadcn UI - Component library
- Next.js team - React framework

---

**Happy lending! 🚀**
