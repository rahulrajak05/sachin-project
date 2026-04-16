# User Management System - MERN Assessment

A full-stack MERN web application for secure user management with role-based access control (RBAC).

## 🚀 Quick Start

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env - set MongoDB URI and JWT secrets

# Seed database with demo users
npm run seed

# Start development server
npm run dev
```

Backend runs on `http://localhost:5000`

**Demo Credentials:**
- Admin: `admin` / `admin123456`
- Manager: `manager` / `manager123456`
- User: `user1` / `user123456`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Start development server
npm run dev
```

Frontend runs on `http://localhost:5173`

## ✨ Features

### Authentication & Authorization
- JWT-based authentication (access + refresh tokens)
- Role-based access control (Admin, Manager, User)
- Secure password hashing with bcrypt
- Protected API endpoints

### User Management
- **Admin**: Full CRUD operations, assign/change roles, manage all users
- **Manager**: View users, update non-admin users, limited admin capabilities
- **User**: View/update own profile only

### User Lifecycle
- User registration and login
- Create, read, update, deactivate users
- Role and status management
- Audit tracking (createdBy, updatedBy, timestamps)

### Frontend Features
- Login/Register pages
- Role-based dashboard
- User list with search, filters, pagination
- Create/Edit/Delete user functionality
- Profile management
- Responsive design
- Protected routes

## 📁 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/       # Database config
│   │   ├── models/       # Mongoose models
│   │   ├── controllers/  # Route handlers
│   │   ├── services/     # Business logic
│   │   ├── middlewares/  # Auth, validation, error handling
│   │   ├── routes/       # API routes
│   │   ├── validators/   # Input validation
│   │   └── utils/        # JWT utilities
│   ├── scripts/
│   │   └── seed.js       # Database seeding
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── pages/        # Page components
│   │   ├── components/   # Reusable components
│   │   ├── context/      # Auth context
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API client
│   │   └── utils/        # Helper functions
│   └── .env.example
│
└── README.md
```

## 🔐 Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with expiration
- Role-based authorization on backend
- Input validation and sanitization
- CORS protection
- Helmet for HTTP headers
- No password exposed in responses

## 🗄️ Database Schema

### User Model
- `_id`: ObjectId (primary key)
- `name`: String (required)
- `email`: String (required, unique)
- `username`: String (unique, optional)
- `password`: String (required, hashed)
- `role`: Enum ['admin', 'manager', 'user']
- `status`: Enum ['active', 'inactive']
- `isDeleted`: Boolean (soft delete)
- `createdBy`: ObjectId (ref: User)
- `updatedBy`: ObjectId (ref: User)
- `createdAt`: Date
- `updatedAt`: Date

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login (returns tokens)
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### User Management
- `GET /api/users` - List users (admin/manager)
- `GET /api/users/:id` - Get user details
- `POST /api/users` - Create user (admin)
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Deactivate user (admin)
- `GET /api/users/me` - Get own profile
- `PATCH /api/users/me` - Update own profile

## 🚀 Deployment

### Backend (Render/Railway/Heroku)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables (MONGODB_URI, JWT_SECRET, etc.)
4. Deploy

### Frontend (Vercel/Netlify)
1. Run `npm run build` to generate `dist/` directory
2. Deploy `dist/` folder to hosting platform
3. Set `VITE_API_BASE_URL` pointing to deployed backend

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://...
JWT_SECRET=your-secret-key
ACCESS_TOKEN_SECRET=your-access-secret
REFRESH_TOKEN_SECRET=your-refresh-secret
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🧪 Testing: Demo Flows

### Admin Workflow
1. Login: admin / admin123456
2. Create new user
3. Assign role and status
4. Edit user details
5. View audit information
6. Deactivate user

### Manager Workflow
1. Login: manager / manager123456
2. View all non-admin users
3. Edit user profile (excluding role)
4. Search and filter users

### User Workflow
1. Login: user1 / user123456
2. View own profile
3. Update name and password
4. Cannot access user management

## 📄 License

This project is for assessment purposes.
