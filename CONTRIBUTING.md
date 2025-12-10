# Contributing to SME Loan Pre-Screen

Thank you for your interest in contributing! Here's how to get started.

## Getting Started

### 1. Fork & Clone
\`\`\`bash
# Fork on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
cd sme-loan-prescreen
\`\`\`

### 2. Create Feature Branch
\`\`\`bash
git checkout -b feature/your-feature-name
\`\`\`

### 3. Install Dependencies
\`\`\`bash
npm run install-all
# Installs both frontend and backend dependencies
\`\`\`

### 4. Set Up Environment
\`\`\`bash
# Backend
cd server
cp .env.example .env
# Edit .env with your MongoDB URI

# Frontend
cd ..
cp .env.local.example .env.local
\`\`\`

### 5. Start Development Servers
\`\`\`bash
# Terminal 1
cd server && npm run dev

# Terminal 2
npm run dev
\`\`\`

## Development Workflow

### Code Style Guide

**Frontend (TypeScript/React)**
- Use TypeScript for all `.tsx` files
- Follow existing component patterns
- Use Tailwind CSS for styling
- Use shadcn/ui components when available

**Backend (Node.js)**
- Use ES6+ syntax
- Follow Express patterns (models, controllers, routes)
- Add JSDoc comments for functions
- Handle errors properly

### Before Committing

\`\`\`bash
# Check code style
npm run lint

# Fix issues
npm run lint --fix

# Test your changes locally
npm run build
\`\`\`

### Commit Messages

Use clear, descriptive commit messages:

- ✅ `Add document upload feature`
- ✅ `Fix login form validation`
- ✅ `Update API response formatting`
- ❌ `fix stuff`
- ❌ `update`

Format: `[Type] Description`

Types: Add, Fix, Update, Remove, Refactor, Docs

### Examples
\`\`\`bash
git commit -m "Add application export to CSV feature"
git commit -m "Fix database connection timeout issue"
git commit -m "Update eligibility assessment logic"
\`\`\`

## Pull Request Process

### 1. Keep Fork Updated
\`\`\`bash
git remote add upstream https://github.com/ORIGINAL_OWNER/sme-loan-prescreen.git
git pull upstream main
\`\`\`

### 2. Commit Your Changes
\`\`\`bash
git add .
git commit -m "Your descriptive message"
\`\`\`

### 3. Push to Fork
\`\`\`bash
git push origin feature/your-feature-name
\`\`\`

### 4. Create Pull Request
- Go to GitHub
- Click "New Pull Request"
- Provide:
  - Clear title
  - Description of changes
  - Related issue numbers
  - Testing details

### 5. PR Review
- Maintainers will review
- Respond to feedback
- Make requested changes
- Update PR as needed

## Feature Requests

### Before Starting

1. Check existing issues/discussions
2. Verify it aligns with project goals
3. Open an issue to discuss approach

### When Adding Features

- Keep changes focused
- Test thoroughly
- Update documentation
- Add error handling
- Consider edge cases

## Bug Reports

### Create an Issue With

- [ ] Clear title describing the bug
- [ ] Steps to reproduce
- [ ] Expected behavior
- [ ] Actual behavior
- [ ] Environment (OS, Node version, etc.)
- [ ] Error messages/logs
- [ ] Screenshots (if applicable)

### Example
\`\`\`
Title: Login fails with special characters in password

Steps to Reproduce:
1. Go to login page
2. Enter password with @ character
3. Click login
4. See error

Expected: Login succeeds
Actual: "Invalid credentials" error

Error: 
\`\`\`

## Code Review Checklist

When submitting PR, ensure:

- [ ] Code follows project style guide
- [ ] TypeScript types are correct
- [ ] No console.log or debug code
- [ ] Error handling is proper
- [ ] Database migrations are included
- [ ] Tests pass locally
- [ ] Documentation is updated
- [ ] Commit messages are clear

## Testing Recommendations

### Frontend
- Test all form inputs
- Verify error messages
- Check responsive design
- Test with different browsers

### Backend
- Test API endpoints with curl/Postman
- Verify error handling
- Check authentication
- Test with invalid data

## Need Help?

- Check README.md for setup help
- Review existing code for patterns
- Ask in discussions/issues
- Check documentation

## Questions?

Feel free to ask! We're here to help. Open a discussion if unsure.

---

**Thank you for contributing!**
