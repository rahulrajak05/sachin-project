# Architecture & Implementation Summary

## Project Overview

This is a complete MERN (MongoDB, Express, React, Node.js) stack application for user management with role-based access control (RBAC). The system supports secure authentication, authorization, and user lifecycle management across three roles: Admin, Manager, and User.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Login Page  │  │ Dashboard    │  │ User Mgmt    │  │
│  └──────────────┘  │ Profile      │  │ List/Create  │  │
│                     │              │  │ Edit/Delete  │  │
│                     └──────────────┘  └──────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Auth Context + Protected Routes                │  │
│  │  Axios API Client with interceptors             │  │
│  └──────────────────────────────────────────────────┘  │
└──────────────────┬───────────────────────────────────┘
                   │
         HTTP/REST │ (JWT in Authorization header)
                   │
┌──────────────────▼───────────────────────────────────┐
│             Backend (Express.js)                      │
│  ┌────────────────────────────────────────────────┐  │
│  │  CORS + Helmet + Morgan (logging)              │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌─────────────────┐   ┌──────────────────────────┐ │
│  │  Auth Routes    │   │  User Routes             │ │
│  │  /register      │   │  /users (list/create)    │ │
│  │  /login         │   │  /users/:id (get/update) │ │
│  │  /refresh       │   │  /users/:id (delete)     │ │
│  │  /me            │   │  /users/me (profile)     │ │
│  └─────────────────┘   └──────────────────────────┘ │
│           │                      │                   │
│  ┌────────▼──────┐      ┌────────▼──────────┐      │
│  │ Auth Middleware│      │ Authorize         │      │
│  │ - JWT verify  │      │ (role checks)     │      │
│  │ - Token parse │      │ - admin           │      │
│  │ - User context│      │ - manager         │      │
│  │               │      │ - user            │      │
│  └────────────────┘      └───────────────────┘      │
│           │                      │                   │
│  ┌────────▼────────────────────────────────┐        │
│  │  Controllers                             │        │
│  │  - authController (register/login/me)   │        │
│  │  - userController (CRUD operations)     │        │
│  └────────▼────────────────────────────────┘        │
│           │                                          │
│  ┌────────▼────────────────────────────────┐        │
│  │  Services (Business Logic)               │        │
│  │  - userService.js                       │        │
│  │  - listUsers, getUserById, createUser   │        │
│  │  - updateUser, deactivateUser, etc.     │        │
│  └────────▼────────────────────────────────┘        │
│           │                                          │
│  ┌────────▼────────────────────────────────┐        │
│  │  Validators & Sanitizers                │        │
│  │  - Input validation (express-validator) │        │
│  │  - Email, password, role validation     │        │
│  └────────▼────────────────────────────────┘        │
│           │                                          │
└───────────┼──────────────────────────────────────────┘
            │
     MongoDB │ (Mongoose ODM)
            │
┌───────────▼──────────────────────────────────────────┐
│           MongoDB Database                            │
│  Collections:                                        │
│  - users {                                           │
│      _id, name, email, username,                     │
│      password (hashed), role, status,                │
│      isDeleted, createdBy, updatedBy,                │
│      createdAt, updatedAt                            │
│    }                                                 │
└──────────────────────────────────────────────────────┘
```

## Component Hierarchy

### Frontend Structure
```
App.jsx (Routes)
├── LoginPage.jsx
├── RegisterPage.jsx
├── ProtectedRoute (wrapper)
│   ├── Navbar.jsx
│   └── Page Components:
│       ├── DashboardPage.jsx (role-based)
│       ├── UsersPage.jsx (admin/manager only)
│       │   ├── CreateUserForm
│       │   └── UserDetailModal
│       └── ProfilePage.jsx (all roles)
│
Context:
├── AuthContext (login, logout, auth state)
│
Hooks:
├── useAuth (access auth context)
├── useApiClient (axios with interceptors)
│
Services:
├── apiClient.js (axios instance + interceptor)
├── authService.js (API calls)
│
Utils:
└── (Helper functions)
```

### Backend Structure
```
server.js (Entry point)
└── app.js (Express app setup)
    │
    ├── Middleware stack:
    │   ├── CORS
    │   ├── Helmet
    │   ├── morgon (logging)
    │   ├── JSON parser
    │   └── Cookie parser
    │
    ├── Health check route
    │
    ├── /api/auth (Routes)
    │   ├── POST /register → authController.register
    │   ├── POST /login → authController.login
    │   ├── POST /refresh → authController.refresh
    │   └── GET /me → auth middleware → authController.me
    │
    ├── /api/users (Routes)
    │   ├── GET / → auth + authorize → userController.getUsers
    │   ├── GET /:id → auth + authorize → userController.getUserById
    │   ├── POST / → auth + authorize(admin) → userController.createUser
    │   ├── PATCH /:id → auth + authorize → userController.updateUser
    │   ├── DELETE /:id → auth + authorize(admin) → userController.deleteUser
    │   ├── GET /me → auth → userController.getMyProfile
    │   └── PATCH /me → auth → userController.updateMyProfile
    │
    └── Error handlers (notFound, errorHandler)

Models:
└── User.js (Mongoose schema)
    ├── Fields: name, email, username, password, role, status, etc.
    ├── Methods: comparePassword, toSafeObject
    └── Hooks: pre-save password hashing

Controllers:
├── authController.js (register, login, refresh, me)
└── userController.js (CRUD + profile operations)

Services:
└── userService.js (Business logic for user operations)

Middlewares:
├── auth.js (JWT verification)
├── authorize.js (Role-based authorization)
├── validateRequest.js (express-validator error handling)
└── errorHandler.js (Centralized error handling)

Validators:
├── authValidators.js (register/login validation)
└── userValidators.js (user CRUD validation)

Utils:
└── jwt.js (Token generation/verification)

Config:
└── db.js (MongoDB connection)

Scripts:
└── seed.js (Database seeding with demo users)
```

## Data Flow

### Authentication Flow
```
1. User submits login form (email/username + password)
   │
2. Frontend sends: POST /api/auth/login
   │
3. Backend:
   ├── Validates input (express-validator)
   ├── Finds user in MongoDB
   ├── Compares password with bcrypt
   ├── Generates JWT tokens (access + refresh)
   └── Returns user data + tokens
   │
4. Frontend:
   ├── Stores auth state in AuthContext
   ├── Stores auth object in localStorage
   └── Redirects to dashboard
   │
5. Subsequent requests:
   ├── Attach token to Authorization header
   ├── Backend verifies token in auth middleware
   ├── attaches user info to req.user
   └── Controller processes request
```

### Authorization Flow
```
1. User (role: user) tries to access /api/users
   │
2. Backend router:
   ├── Runs auth middleware (checks token)
   ├── Runs authorize('admin', 'manager') middleware
   │   ├── Checks req.user.role
   │   └── If not in allowed roles → 403 Forbidden
   └── Request blocked before controller
   │
3. User (role: admin) tries to create user
   ├── auth middleware ✓
   ├── authorize('admin') middleware ✓
   ├── userController.createUser runs
   └── User created in database
```

### RBAC Matrix

| Operation | Admin | Manager | User |
|-----------|-------|---------|------|
| Register | ✓ | ✓ | ✓ |
| Login | ✓ | ✓ | ✓ |
| List users | ✓ | ✓ (non-admin) | ✗ |
| View user details | ✓ | ✓ (non-admin) | ✗ |
| Create user | ✓ | ✗ | ✗ |
| Edit user | ✓ | ✓ (can't change role) | ✗ |
| Delete user | ✓ | ✗ | ✗ |
| View own profile | ✓ | ✓ | ✓ |
| Edit own profile | ✓ | ✓ | ✓ |
| Edit own role | ✗ | ✗ | ✗ |

## Security Implementation

### Password Security
```
1. User registration/creation:
   ├── Validate password length (min 8 chars)
   ├── Hash with bcrypt (10 salt rounds)
   └── Store hashed password in database

2. Login process:
   ├── Retrieve user from DB
   ├── Compare submitted password with hash
   └── If match → generate tokens

3. Password never:
   ├── Stored in plaintext
   ├── Returned in API responses
   └── Logged
```

### JWT Security
```
1. Access Token:
   ├── Payload: user ID, role
   ├── Expiry: 15 minutes (configurable)
   └── Used for: API requests

2. Refresh Token:
   ├── Payload: user ID, role, type=refresh
   ├── Expiry: 7 days (configurable)
   └── Used for: Getting new access token

3. Token usage:
   ├── Frontend: Stores in localStorage
   ├── Sent in: Authorization: Bearer TOKEN header
   ├── Backend: Verified with JWT_SECRET
   └── Expired tokens trigger re-login
```

### RBAC Security
```
1. Frontend:
   ├── Shows/hides UI based on role
   └── Prevents route access (ProtectedRoute)

2. Backend (Double-check):
   ├── authorize middleware checks role again
   ├── Controllers verify user permissions
   └── Database queries filtered by role
```

## Key Design Patterns

### Service Layer Pattern
- Controllers handle HTTP concerns
- Services handle business logic
- Separation of concerns
- Easy to test

### Middleware Pattern
- Composable middleware chain
- Each middleware handles one concern
- Early termination on errors

### Error Handling
- Centralized error handler middleware
- Proper HTTP status codes
- Client-friendly error messages
- No stack traces in production

### Validation Pattern
- Express-validator for input validation
- Validation runs before controllers
- Consistent error format

## Performance Considerations

### Database
- MongoDB queries indexed on frequently accessed fields
- Pagination implemented (default 10 items/page)
- Soft delete (not hard delete) for data preservation
- Population of references (createdBy, updatedBy)

### Caching
- JWT tokens cached on client-side
- No server-side session storage (stateless)
- Refresh tokens allow long-lived sessions

### API Response
- Only essential data returned
- Passwords never included
- Pagination reduces payload size
- Proper Content-Type headers

### Frontend
- React hooks for state management
- Vite for fast development and build
- Minimal build size (~300KB gzipped)
- Responsive CSS (mobile-first)

## Scalability Considerations

### Current Implementation
- Single backend instance
- Single database instance
- Session-less (stateless) backend

### Future Improvements
- Load balancing (multiple backend instances)
- Database replication & sharding
- Caching layer (Redis)
- CDN for frontend assets
- Microservices architecture
- API gateway

## Testing Strategy

### Unit Tests (To be added)
- Service functions with mocked database
- Validator functions
- JWT utility functions

### Integration Tests (To be added)
- Full API endpoint tests
- Database interactions
- Authentication flow
- Authorization rules

### E2E Tests (To be added)
- Frontend workflows
- Cross-role scenarios
- Error handling
- UI responsiveness

### Manual Testing Covered
- See TESTING.md for full test suite
- cURL examples for API testing
- Feature test cases for frontend
