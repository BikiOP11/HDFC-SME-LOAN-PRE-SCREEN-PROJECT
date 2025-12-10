# GitHub Git Commands Quick Reference

## First Time Upload to GitHub

### Step 1: Initialize Local Repository
\`\`\`bash
cd your-project-folder
git init
\`\`\`

### Step 2: Add All Files
\`\`\`bash
git add .
\`\`\`

### Step 3: Make First Commit
\`\`\`bash
git commit -m "Initial commit: SME Loan Pre-Screen MERN application"
\`\`\`

### Step 4: Create Main Branch
\`\`\`bash
git branch -M main
\`\`\`

### Step 5: Add GitHub Remote
Replace `YOUR_USERNAME` with your actual GitHub username:
\`\`\`bash
git remote add origin https://github.com/YOUR_USERNAME/sme-loan-prescreen.git
\`\`\`

### Step 6: Push to GitHub
\`\`\`bash
git push -u origin main
\`\`\`

Done! Your code is now on GitHub.

---

## After Initial Upload

### Push New Changes
\`\`\`bash
git add .
git commit -m "Description of what you changed"
git push origin main
\`\`\`

### Pull Latest Changes
\`\`\`bash
git pull origin main
\`\`\`

### Check Status
\`\`\`bash
git status
\`\`\`

### View Commit History
\`\`\`bash
git log
\`\`\`

---

## Working with Branches

### Create Feature Branch
\`\`\`bash
git checkout -b feature/your-feature-name
\`\`\`

### Switch Branches
\`\`\`bash
git checkout branch-name
\`\`\`

### Push Feature Branch
\`\`\`bash
git push origin feature/your-feature-name
\`\`\`

### Merge Branch (after PR approved)
\`\`\`bash
git checkout main
git pull origin main
git merge feature/your-feature-name
git push origin main
\`\`\`

### Delete Branch Locally
\`\`\`bash
git branch -d feature/old-feature
\`\`\`

### Delete Branch on GitHub
\`\`\`bash
git push origin --delete feature/old-feature
\`\`\`

---

## Undo Changes

### Undo Changes Before Committing
\`\`\`bash
git checkout -- filename.js
\`\`\`

### Undo Last Commit (Keep Changes)
\`\`\`bash
git reset --soft HEAD~1
\`\`\`

### Undo Last Commit (Discard Changes)
\`\`\`bash
git reset --hard HEAD~1
\`\`\`

### Revert Specific Commit
\`\`\`bash
git revert commit-hash
git push origin main
\`\`\`

---

## Version Tags

### Create Release Tag
\`\`\`bash
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"
\`\`\`

### Push Tags
\`\`\`bash
git push origin --tags
\`\`\`

### View Tags
\`\`\`bash
git tag
\`\`\`

---

## Remote Management

### View Remote URL
\`\`\`bash
git remote -v
\`\`\`

### Change Remote URL
\`\`\`bash
git remote set-url origin https://github.com/yourusername/newrepo.git
\`\`\`

### Add Second Remote
\`\`\`bash
git remote add upstream https://github.com/original-owner/repo.git
\`\`\`

---

## Useful Aliases

Add these to your git config for shortcuts:

\`\`\`bash
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.cm "commit -m"
git config --global alias.push "push origin main"
git config --global alias.pull "pull origin main"
\`\`\`

Then use:
\`\`\`bash
git st          # instead of git status
git co branch   # instead of git checkout branch
git cm "msg"    # instead of git commit -m "msg"
\`\`\`

---

## Troubleshooting

### Authentication Failed
\`\`\`bash
# Use Personal Access Token instead of password
# Create at: GitHub Settings → Developer Settings → Personal Access Tokens
\`\`\`

### Repository Already Exists
\`\`\`bash
rm -rf .git
# Then start from "Step 1: Initialize Local Repository"
\`\`\`

### Failed to Push
\`\`\`bash
git pull origin main
git push origin main
\`\`\`

### Check What Changed
\`\`\`bash
git diff                    # Unstaged changes
git diff --staged          # Staged changes
git diff commit1 commit2   # Between commits
\`\`\`

---

## Common Workflow

\`\`\`bash
# 1. Create feature branch
git checkout -b feature/my-feature

# 2. Make changes and commit
git add .
git commit -m "Add my feature"

# 3. Push branch
git push origin feature/my-feature

# 4. Create Pull Request on GitHub

# 5. After approval, merge
git checkout main
git pull origin main
git merge feature/my-feature
git push origin main

# 6. Delete feature branch
git branch -d feature/my-feature
git push origin --delete feature/my-feature
\`\`\`

---

**Tip:** Use [GitHub Desktop](https://desktop.github.com) for a visual interface!
