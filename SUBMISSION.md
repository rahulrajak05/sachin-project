# Submission Checklist

Complete this checklist before submitting your assessment.

## Code & Repository
- [ ] Both frontend and backend code pushed to **public GitHub repository**
- [ ] README.md provides setup instructions
- [ ] .env.example files exist (with sample values, no secrets)
- [ ] .gitignore configured (no node_modules, .env files in repo)
- [ ] Meaningful commit history (not just initial commit)
- [ ] Code is clean and well-organized

## Backend Implementation
- [ ] Express server running on port 5000 (or configurable)
- [ ] MongoDB connection configured
- [ ] User model with required fields
- [ ] JWT authentication (access + refresh tokens)
- [ ] Password hashing with bcrypt
- [ ] Role-based authorization (Admin, Manager, User)
- [ ] Input validation on all endpoints
- [ ] Error handling with proper HTTP status codes
- [ ] Audit fields (createdAt, updatedAt, createdBy, updatedBy)
- [ ] Seed script with demo users
- [ ] CORS enabled for frontend origin
- [ ] API endpoints working (tested with curl/Postman)

## Backend API Routes
- [ ] POST /api/auth/register - User registration
- [ ] POST /api/auth/login - User login (returns tokens)
- [ ] POST /api/auth/refresh - Token refresh
- [ ] GET /api/auth/me - Current user info
- [ ] GET /api/users - List users (admin/manager only)
- [ ] GET /api/users/:id - Get user details (admin/manager only)
- [ ] POST /api/users - Create user (admin only)
- [ ] PATCH /api/users/:id - Update user (admin/manager)
- [ ] DELETE /api/users/:id - Delete/deactivate user (admin only)
- [ ] GET /api/users/me - Own profile (authenticated)
- [ ] PATCH /api/users/me - Update own profile (authenticated)

## Frontend Implementation
- [ ] React app with Vite
- [ ] React Router for navigation
- [ ] Auth context for state management
- [ ] Protected routes requiring authentication
- [ ] Login page with demo credentials displayed
- [ ] Register page (optional but recommended)
- [ ] Dashboard with role-based views
- [ ] User management page (admin/manager only)
- [ ] User profile page (all roles)
- [ ] Navigation bar with user info and logout
- [ ] Search and filter functionality
- [ ] Pagination for user lists
- [ ] Modal/detail view for user information
- [ ] Create, edit, delete user capabilities
- [ ] Clean and responsive CSS styling
- [ ] Error messages displayed
- [ ] Loading states

## Security Features
- [ ] Passwords never returned in API responses
- [ ] JWT tokens stored securely (localStorage acceptable for this assessment)
- [ ] Role checks on both frontend and backend
- [ ] Input validation and sanitization
- [ ] CORS configured properly
- [ ] Helmet headers enabled
- [ ] Soft delete for users (isDeleted flag)

## Deployment
- [ ] Backend deployed and publicly accessible
- [ ] Backend API health check working
- [ ] Frontend deployed and publicly accessible
- [ ] Frontend configured to use deployed backend URL
- [ ] Demo users work on deployed version
- [ ] No console errors in browser
- [ ] All CRUD operations working on deployed version

## Documentation
- [ ] README.md with setup instructions
- [ ] DEPLOYMENT.md with deployment steps
- [ ] API documentation or examples
- [ ] Environment variables documented (.env.example)
- [ ] Database schema documented

## Demo Video (2-3 minutes)
- [ ] Screen recording showing working app
- [ ] Demonstrate login flow as different roles
- [ ] Show user creation (admin)
- [ ] Show user list with search/filter
- [ ] Show user detail view (audit info visible)
- [ ] Show profile update
- [ ] Show RBAC in action (login as different roles)
- [ ] Show UI quality and responsiveness
- [ ] Clear video quality
- [ ] Uploaded to Google Drive or YouTube (unlisted)

## Form Submission Preparation
1. **GitHub Repository Link** (public)
   - Format: https://github.com/username/repo-name
   
2. **Backend URL** (deployed)
   - Format: https://your-backend.onrender.com
   
3. **Frontend URL** (deployed)
   - Format: https://your-frontend.vercel.app
   
4. **Video Link**
   - Google Drive or YouTube (unlisted)
   
5. **Demo Credentials** (in README)
   - Admin: email / password
   - Manager: email / password
   - User: email / password

## Final Checks Before Submission
- [ ] Backend can be started locally with: `npm install && npm run dev`
- [ ] Frontend can be started locally with: `npm install && npm run dev`
- [ ] Deployed backend responds to health check
- [ ] Deployed frontend loads without errors
- [ ] All form fields are valid and ready to submit
- [ ] Video shows all key features
- [ ] README is comprehensive and clear
- [ ] No sensitive data (API keys, passwords) in code

## Submission Link
Form: https://forms.gle/fgbFeS2dgiZ4pqez9

DEADLINE: April 17, 2026, 6:00 PM IST
