# GitHub Setup & Submission Guide

## Step 1: Initialize Git Repository

```bash
cd "d:/sachin project"

# Initialize git
git init

# Configure git (if not already done)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Check configuration
git config --list
```

## Step 2: Add Files to Git

```bash
# From project root: d:/sachin project

# Add all files
git add .

# View what's staged
git status

# Create first commit
git commit -m "Initial commit: User Management System MERN application

- Backend: Express.js with JWT auth and RBAC
- Frontend: React with role-based UI
- Features: User CRUD, authentication, role management
- Database: MongoDB schemas and seed data"
```

## Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `user-management-system` (or your choice)
3. Description: "MERN User Management System with Role-Based Access Control"
4. **IMPORTANT: Select "Public"** (Required for assessment)
5. Click "Create repository"
6. Copy the HTTPS URL (e.g., `https://github.com/username/user-management-system.git`)

## Step 4: Push Code to GitHub

```bash
# From project root

# Add remote (replace with your repository URL)
git remote add origin https://github.com/USERNAME/user-management-system.git

# Rename branch if needed (GitHub may use 'main')
git branch -M main

# Push code
git push -u origin main

# Verify
git remote -v
```

## Step 5: Structure Your Repositories

You have two options:

### Option A: Single Repository (Monorepo)
```
user-management-system/
├── backend/
│   ├── src/
│   ├── scripts/
│   ├── package.json
│   ├── README.md
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── README.md
│   └── .env.example
├── README.md (main guide)
├── DEPLOYMENT.md
├── TESTING.md
├── ARCHITECTURE.md
└── SUBMISSION.md
```

### Option B: Separate Repositories
```
Backend repo:
- user-management-backend/
  ├── src/
  ├── scripts/
  ├── README.md
  └── ...

Frontend repo:
- user-management-frontend/
  ├── src/
  ├── public/
  ├── README.md
  └── ...
```

**Recommendation: Option A (Monorepo)** - Easier to manage and deploy

## Step 6: Push Additional Commits

As you make changes, commit regularly:

```bash
# Make changes to files

# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: Add user creation form and validation"

# Push to GitHub
git push origin main

# View commits
git log --oneline
```

## Good Commit Messages

Bad:
- "fix"
- "update"
- "changes"

Good:
```
feat: Implement JWT authentication with refresh tokens
fix: Fix role authorization for manager users
docs: Add deployment guide
refactor: Extract API client to separate service
test: Add user validation tests
chore: Update dependencies
```

Format:
```
type: subject

description (optional)

- Bullet point 1
- Bullet point 2
```

Types:
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation
- **refactor**: Code reorganization
- **test**: Tests
- **chore**: Maintenance

## Step 7: Create .gitignore

Already created at project root. Verify it includes:
```
node_modules/
.env
.env.local
dist/
build/
.DS_Store
*.log
```

## Step 8: Repository Management

### View GitHub Repository
```bash
# Open in browser
git remote -v

# Or directly visit
https://github.com/USERNAME/user-management-system
```

### Make Repository Public

If already created but private:

1. Go to repository settings
2. Scroll to "Danger Zone"
3. Click "Make public"
4. Confirm

### Add Collaborators (Optional)

If evaluator needs access:
1. Go to Settings → Collaborators
2. Add their GitHub username
3. They'll receive invitation

## Step 9: Documentation on GitHub

Your README.md will be shown on repository homepage.

Key sections to include:
1. Project description
2. Features
3. Tech stack
4. Architecture diagram (can use Markdown)
5. Installation & setup
6. Usage examples
7. Deployment
8. Testing guide
9. API documentation
10. Contributing guidelines

**Before submission, verify GitHub repo includes:**
- [ ] All source code (backend + frontend)
- [ ] All documentation files
- [ ] README.md with setup instructions
- [ ] .env.example (no actual secrets)
- [ ] .gitignore properly configured
- [ ] Repository is PUBLIC
- [ ] Meaningful commit history
- [ ] No node_modules or build artifacts

## Step 10: Verify Repository Before Submission

```bash
# 1. Check remote
git remote -v

# 2. Verify branch
git branch

# 3. Check last commits
git log --oneline | head -10

# 4. Check what's tracked
git ls-files

# 5. Verify no secrets
git grep -E "(password|secret|token)" || echo "✓ No secrets found"

# 6. Check file sizes
du -sh backend node_modules/ || echo "node_modules excluded ✓"
du -sh frontend node_modules/ || echo "node_modules excluded ✓"
```

## Step 11: Clone to Verify

Test that someone can clone and run your project:

```bash
# Create temp directory
mkdir test-clone
cd test-clone

# Clone your repo
git clone https://github.com/USERNAME/user-management-system.git

# Test backend setup
cd user-management-system/backend
npm install
npm run dev

# In another terminal, test frontend
cd ../frontend
npm install
npm run dev
```

If this works, your submission is ready!

## Common Issues

### Pushing Fails
```bash
# Verify you have write access
git remote -v

# Set upstream if first push
git push -u origin main

# If conflicts, pull first
git pull origin main
git push origin main
```

### node_modules Accidentally Committed
```bash
# Remove from git (not local disk)
git rm -r --cached node_modules/

# Add to .gitignore if not already
echo "node_modules/" >> .gitignore

# Commit
git commit -m "Remove node_modules from git"
git push
```

### .env File Accidentally Committed
```bash
# Remove from git
git rm -r --cached .env

# Do NOT do this if sensitive data was exposed:
# - Get new secrets/API keys
# - Leak should be reported

# Create .env.example instead
git add .env.example
git commit -m "Add .env.example template"
git push
```

### Need to Edit Last Commit
```bash
# Make changes to files
git add .
git commit --amend --no-edit
git push --force-with-lease

# Or change commit message
git commit --amend -m "New commit message"
git push --force-with-lease
```

## Step 12: Final Pre-Submission

1. **Local**: Everything runs and works
2. **GitHub**: Repository is public with all files
3. **Backend**: Deployed and API responds
4. **Frontend**: Deployed and connects to backend
5. **Video**: 2-3 minutes showing all features
6. **Form**: All fields filled with correct links

## Submission Links

- Form: https://forms.gle/fgbFeS2dgiZ4pqez9
- Need: GitHub URL, Backend URL, Frontend URL, Video URL

Example submission:
```
GitHub: https://github.com/johndoe/user-management-system
Backend: https://user-mgmt-backend.onrender.com
Frontend: https://user-mgmt-frontend.vercel.app
Video: https://youtu.be/xxxxxxxx (unlisted)
```

---

**You're all set! Good luck with your submission!** 🚀
