# Deployment Guide

## Prerequisites
- MongoDB Atlas account (free tier available at https://www.mongodb.com/cloud/atlas)
- GitHub account with repository pushed
- Render, Railway, Vercel, or Netlify account

## Backend Deployment (Render)

### 1. MongoDB Atlas Setup (Cloud Database)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. In "Database" section, click "Connect"
4. Copy connection string (choose "Drivers" option)
5. Replace `<password>` with your database password
6. Example: `mongodb+srv://user:pass@cluster.mongodb.net/user-management?retryWrites=true&w=majority`

### 2. Deploy to Render
1. Push backend code to GitHub (public repository)
2. Go to https://render.com
3. Create new "Web Service"
4. Connect GitHub repository (select `backend` directory if in monorepo)
5. Build command: `npm install`
6. Start command: `npm start`
7. In "Advanced" → "Environment Variables", add:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_random_secret_key_change_this
   ACCESS_TOKEN_SECRET=your_access_token_secret
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   NODE_ENV=production
   ```
8. Create service
9. Copy the public URL (e.g., `https://your-app.onrender.com`)

### 3. Seed Database
Once deployed, make a POST request to:
```
POST https://your-app.onrender.com/api/auth/login
Body: { "identifier": "admin", "password": "admin123456" }
```

If login fails, run seed script locally and import to Atlas, or modify seed.js for production.

## Frontend Deployment (Vercel)

### 1. Deploy to Vercel
1. Push frontend code to GitHub (public repository)
2. Go to https://vercel.com
3. Import project (select `frontend` directory if in monorepo)
4. In "Environment Variables", add:
   ```
   VITE_API_BASE_URL=https://your-backend.onrender.com/api
   ```
5. Deploy

### Alternative: Netlify
1. Run `npm run build` locally
2. Drag `dist/` folder to https://app.netlify.com
3. In "Site settings" → "Build & deploy" → "Environment", add `VITE_API_BASE_URL`

## Local Development with MongoDB

### Option 1: MongoDB Atlas (Recommended)
- Follow MongoDB Atlas setup above
- Add connection string to backend `.env`

### Option 2: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB:
   ```bash
   # Windows
   mongod
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```
3. Set `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/user-management
   ```

## Running Locally

### Terminal 1: Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with MongoDB URI and secrets
npm run seed
npm run dev
```

### Terminal 2: Frontend
```bash
cd frontend
npm install
npm run dev
```

Access: http://localhost:5173

## Testing Deployed Application

1. **Login as Admin:**
   - URL: https://your-frontend.vercel.app/login
   - Email: admin@example.com
   - Password: admin123456

2. **Create New User:**
   - Go to "Manage Users"
   - Click "+ Create User"
   - Fill form and submit

3. **Test Manager Role:**
   - Login: manager@example.com / manager123456
   - View users but cannot delete admins

4. **Test User Role:**
   - Login: user1@example.com / user123456
   - Can only see own profile

## Troubleshooting

### Backend won't connect to MongoDB
- Check connection string in `.env`
- Verify MongoDB cluster is running
- For Atlas: whitelist your IP in cluster settings

### Frontend shows "API connection error"
- Check `VITE_API_BASE_URL` is set correctly
- Ensure backend is running
- Check CORS is enabled in backend (it is by default)

### 401 Unauthorized errors
- Tokens may have expired
- Clear browser localStorage and login again
- Check JWT_SECRET matches between sessions

### Build failures
- Ensure Node.js 16+ is installed
- Delete `node_modules` and run `npm install`
- Clear npm cache: `npm cache clean --force`
