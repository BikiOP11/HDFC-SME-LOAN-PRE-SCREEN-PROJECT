# Complete Guide: Upload MERN App to GitHub

This guide walks you through uploading your SME Loan Pre-Screen MERN application to GitHub.

## Prerequisites

1. **GitHub Account** - Free at [github.com](https://github.com)
2. **Git Installed** - Download from [git-scm.com](https://git-scm.com)
3. **Project Folder** - Your local project ready to upload

---

## Step-by-Step Upload

### Step 1: Create GitHub Repository (2 minutes)

1. Go to [github.com](https://github.com) and login
2. Click **+** → **New Repository** (top right)
3. Fill in:
   - **Repository Name**: `sme-loan-prescreen`
   - **Description**: "MERN Stack - SME Loan Pre-Screen Application"
   - **Visibility**: Select **Public** (free)
4. Click **Create Repository**
5. **Copy the HTTPS URL** shown (you'll need it next)

Example URL:
\`\`\`
https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
\`\`\`

---

### Step 2: Open Terminal in Your Project

On your computer:
- **Windows**: Right-click folder → "Open in Terminal" or "Git Bash Here"
- **Mac**: Right-click → "New Terminal at Folder"
- **Linux**: Right-click → "Open Here" → Terminal

---

### Step 3: Initialize Git (One-time)

Copy and paste into terminal:

\`\`\`bash
git init
git add .
git commit -m "Initial commit: SME Loan Pre-Screen MERN application"
git branch -M main
\`\`\`

---

### Step 4: Connect to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

\`\`\`bash
git remote add origin https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
\`\`\`

Verify it worked:
\`\`\`bash
git remote -v
\`\`\`

---

### Step 5: Upload Code to GitHub

\`\`\`bash
git push -u origin main
\`\`\`

**What happens:**
- Terminal may ask for GitHub username/password
- Or use Personal Access Token (see troubleshooting)
- Files upload to GitHub

---

### Step 6: Verify Upload

1. Go to `github.com/YOUR_USERNAME/sme-loan-prescreen`
2. Refresh page
3. You should see all your files!

Congrats! Your code is now on GitHub.

---

## What Gets Uploaded (and What Doesn't)

### Uploaded
✓ Frontend code (app/, components/, lib/)
✓ Backend code (server/)
✓ Documentation (README.md, setup guides)
✓ Configuration templates (.env.example)
✓ All other files except ignored ones

### NOT Uploaded (Git Ignore)
✗ `node_modules/` - Will be reinstalled
✗ `.env` - Private secrets (only .env.example uploaded)
✗ `.next/` - Build files
✗ `logs/` - Temporary files
✗ `.DS_Store` - OS files

This is secure by default!

---

## After Upload: Keep Code Updated

### Push New Changes

When you make changes locally:

\`\`\`bash
git add .
git commit -m "Describe what you changed"
git push origin main
\`\`\`

Example messages:
- `git commit -m "Add user dashboard"`
- `git commit -m "Fix login bug"`
- `git commit -m "Update documentation"`

### Pull Latest Changes

If you work on multiple computers:

\`\`\`bash
git pull origin main
\`\`\`

---

## Share Your Code

### GitHub URL
Your code is publicly available at:
\`\`\`
https://github.com/YOUR_USERNAME/sme-loan-prescreen
\`\`\`

### Others Can Use Your Code

They can:

**Option A: Clone (Get live updates)**
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
cd sme-loan-prescreen
npm run install-all
npm run dev
\`\`\`

**Option B: Download ZIP**
1. Click "Code" → "Download ZIP"
2. Extract folder
3. Follow README.md instructions

---

## Troubleshooting

### Error: "Repository not found"

**Problem**: Wrong GitHub URL

**Solution**:
\`\`\`bash
git remote -v          # Check current URL
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
git push -u origin main
\`\`\`

---

### Error: "Authentication failed"

**Problem**: GitHub doesn't recognize password

**Solution**: Use Personal Access Token instead

1. Go to GitHub Settings → Developer Settings → Personal Access Tokens
2. Click "Generate new token"
3. Give it repo access
4. Copy the token
5. In terminal, when asked for password, paste the token

---

### Error: "Updates were rejected"

**Problem**: GitHub and local files are different

**Solution**:
\`\`\`bash
git pull origin main
git push origin main
\`\`\`

---

### Error: ".git already exists"

**Problem**: Git already initialized

**Solution**:
\`\`\`bash
rm -rf .git
# Then start from "Step 3: Initialize Git"
\`\`\`

---

## GitHub Tips & Tricks

### Create Branches for Features

\`\`\`bash
git checkout -b feature/amazing-feature
git push origin feature/amazing-feature
# Then create Pull Request on GitHub
\`\`\`

### Create Release Versions

\`\`\`bash
git tag -a v1.0.0 -m "Version 1.0.0 Release"
git push origin --tags
\`\`\`

### View Commit History

\`\`\`bash
git log
\`\`\`

### See What Changed

\`\`\`bash
git status
git diff
\`\`\`

---

## Next Steps

1. **Share the GitHub link** - github.com/YOUR_USERNAME/sme-loan-prescreen
2. **Update README.md** - Keep it fresh as you make changes
3. **Deploy Backend** - Follow DEPLOYMENT.md
4. **Deploy Frontend** - Follow DEPLOYMENT.md
5. **Add collaborators** - Settings → Collaborators (if team)

---

## Advanced: Two-Terminal Workflow

Once on GitHub, you can work on different computers:

**Computer 1:**
\`\`\`bash
git checkout -b feature/new-feature
# Make changes...
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
\`\`\`

**Computer 2:**
\`\`\`bash
git pull origin main
git checkout feature/new-feature
git pull origin feature/new-feature
# See the same changes!
\`\`\`

---

## Resources

- **GitHub Docs**: [docs.github.com](https://docs.github.com)
- **Git Tutorial**: [git-scm.com/book](https://git-scm.com/book/en/v2)
- **GitHub Guides**: [guides.github.com](https://guides.github.com)
- **Visual Git**: [GitHub Desktop](https://desktop.github.com)

---

## Quick Reference Card

\`\`\`bash
# First time upload
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
git push -u origin main

# Future uploads
git add .
git commit -m "Your message"
git push origin main

# Get updates
git pull origin main
\`\`\`

---

**You're all set! Your MERN app is now on GitHub!** 🚀
