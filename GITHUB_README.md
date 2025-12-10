# SME Loan Pre-Screen Application

A professional MERN stack (MongoDB, Express, React, Node.js) application for streamlined SME loan pre-screening and eligibility assessment.

## Features

- **User Authentication**: Secure JWT-based authentication system
- **Application Dashboard**: View and manage SME loan applications
- **Document Tracking**: Monitor document submission status
- **Eligibility Assessment**: Automatic eligibility determination based on document completeness
- **Advanced Filtering**: Filter applications by status, industry, and category
- **Professional UI**: Clean, banking-industry standard interface
- **Real-time Updates**: Responsive application updates

## Tech Stack

### Frontend
- **Next.js 16** - React framework with server components
- **React 19** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **TypeScript** - Type safety

### Backend
- **Node.js & Express** - Server runtime and framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## Project Structure

\`\`\`
sme-loan-prescreen/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── ui/                      # shadcn UI components
│   ├── login-form.tsx           # Authentication form
│   ├── application-dashboard.tsx # Dashboard component
│   └── ...
├── lib/                         # Utilities and hooks
│   ├── api-client.ts           # API communication
│   └── hooks/                  # Custom hooks
├── public/                      # Static files
├── server/                      # Express backend
│   ├── models/                 # MongoDB schemas
│   ├── controllers/            # Business logic
│   ├── routes/                 # API endpoints
│   ├── middleware/             # Custom middleware
│   └── server.js              # Server entry point
├── styles/                      # Additional styles
├── .env.local.example          # Frontend env template
├── .env.example                # Backend env template
├── package.json                # Frontend dependencies
└── server/package.json         # Backend dependencies
\`\`\`

## Quick Start

### Prerequisites
- Node.js v16 or higher
- MongoDB Atlas account (free tier available)
- npm or yarn package manager

### Installation

1. **Clone the repository**
\`\`\`bash
git clone https://github.com/yourusername/sme-loan-prescreen.git
cd sme-loan-prescreen
\`\`\`

2. **Setup Backend**
\`\`\`bash
cd server
npm install
\`\`\`

Create `server/.env`:
\`\`\`env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/sme-loan-prescreen
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
\`\`\`

3. **Setup Frontend**
\`\`\`bash
cd ..
npm install
\`\`\`

Create `.env.local`:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### Running Locally

**Terminal 1 - Backend:**
\`\`\`bash
cd server
npm run dev
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
npm run dev
\`\`\`

Access the application at `http://localhost:3000`

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create new user account |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user (requires auth) |

### Application Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get specific application |
| POST | `/api/applications` | Create new application |
| PUT | `/api/applications/:id` | Update application |
| GET | `/api/applications/stats/dashboard` | Get dashboard statistics |

## Environment Variables

### Frontend (.env.local)
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### Backend (server/.env)
\`\`\`env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your_secret_key_minimum_32_characters_recommended
PORT=5000
NODE_ENV=development
\`\`\`

## Available Scripts

### Frontend
\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
\`\`\`

### Backend
\`\`\`bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
npm run seed     # Seed database with sample data
\`\`\`

## Deployment

### Frontend - Vercel (Recommended)
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Backend - Railway / Render / Heroku
See `DEPLOYMENT.md` for detailed instructions

### Database - MongoDB Atlas
1. Create free account at mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to backend .env

## Default Test Account

After seeding:
- Email: `officer@hdfc.com`
- Password: `password123`

## Sample Data

The application includes 250 mock SME loan applications. To seed:

\`\`\`bash
cd server
npm run seed
\`\`\`

## Common Issues

| Issue | Solution |
|-------|----------|
| "Port 5000 already in use" | Change PORT in server/.env |
| "Cannot connect to MongoDB" | Verify MONGODB_URI and credentials |
| "CORS error" | Ensure NEXT_PUBLIC_API_URL is correct |
| "Module not found" | Delete node_modules and run npm install |

## File Descriptions

- **app/** - Next.js application structure (frontend pages and layouts)
- **components/** - Reusable React components and UI elements
- **lib/** - Utility functions, API clients, and custom hooks
- **server/** - Express.js backend server with API routes
- **public/** - Static assets and files
- **styles/** - Global stylesheets and theme configurations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues and questions:
- Check `TROUBLESHOOTING_VSCODE.md` for common problems
- Review API documentation in `server/` folder
- Open an issue on GitHub

## Roadmap

- [ ] OAuth integration (Google, GitHub)
- [ ] Advanced analytics dashboard
- [ ] Document upload system
- [ ] Email notifications
- [ ] Mobile app version
- [ ] Automated compliance checks

## Authors

- Built for HDFC Bank SME Loan Pre-Screening
- Powered by v0 AI

---

**Last Updated:** December 2025
