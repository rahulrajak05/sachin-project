# Testing Guide

## API Testing with cURL

### 1. Authentication Endpoints

#### Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "username": "testuser",
    "password": "TestPass123456"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "admin@example.com",
    "password": "admin123456"
  }'
```

Response will include `accessToken` and `refreshToken`.

#### Get current user
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Refresh token
```bash
curl -X POST http://localhost:5000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

### 2. User Management Endpoints

#### List all users (Admin/Manager only)
```bash
curl -X GET "http://localhost:5000/api/users?page=1&limit=10&search=&role=&status=" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Get specific user details (Admin/Manager only)
```bash
curl -X GET http://localhost:5000/api/users/USER_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Create new user (Admin only)
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "New User",
    "email": "newuser@example.com",
    "username": "newuser",
    "role": "user",
    "status": "active",
    "autoGeneratePassword": true
  }'
```

#### Update user (Admin/Manager with restrictions)
```bash
curl -X PATCH http://localhost:5000/api/users/USER_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_UPDATE_TOKEN" \
  -d '{
    "name": "Updated Name",
    "status": "inactive"
  }'
```

#### Deactivate user (Admin only)
```bash
curl -X DELETE http://localhost:5000/api/users/USER_ID \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

#### Get own profile
```bash
curl -X GET http://localhost:5000/api/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Update own profile
```bash
curl -X PATCH http://localhost:5000/api/users/me \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "name": "My New Name",
    "password": "NewPassword123456"
  }'
```

## Frontend Feature Testing

### Test Admin Role
1. Open http://localhost:5173
2. Login: `admin@example.com` / `admin123456`
3. Verify dashboard shows admin-specific cards
4. Go to "Manage Users" page
5. Test search and filters
6. Create new user
7. Edit user details
8. Delete user
9. Verify audit information shows creator/updater

### Test Manager Role
1. Login: `manager@example.com` / `manager123456`
2. Verify cannot see admin options
3. Can view non-admin users
4. Cannot create or delete users
5. Can edit user name and status (but not role)
6. Cannot edit admin users

### Test User Role
1. Login: `user1@example.com` / `user123456`
2. Verify dashboard shows limited options
3. Can only access "My Profile"
4. Cannot access user management
5. Cannot view other users
6. Can update own name and password

### Test Session Management
1. Login as admin
2. Copy access token from localStorage
3. Logout
4. Clear localStorage
5. Try to navigate to /dashboard (should redirect to /login)
6. Login again with different user
7. Verify previous user data is gone

### Test Input Validation
1. Try to register with short password (< 8 chars)
2. Try to create user with invalid email
3. Try to create user with duplicate email
4. Verify error messages appear

### Test RBAC (Role-Based Access Control)
1. As Admin:
   - Can see all users
   - Can create users
   - Can assign roles
   - Can delete users

2. As Manager:
   - Can see all non-admin users
   - Cannot create users
   - Cannot delete users
   - Cannot change user roles

3. As User:
   - Can only see own profile
   - Cannot see user list
   - Cannot create or manage users

## Database Testing

### Check MongoDB Data
```bash
# Connect to MongoDB
mongosh "mongodb://localhost:27017/user-management"

# List all users
db.users.find().pretty()

# Count users
db.users.countDocuments()

# Find specific user
db.users.findOne({ email: "admin@example.com" })

# Check audit fields
db.users.find({ createdBy: ObjectId("...") })
```

## Performance Testing

### Load Test (simple)
```bash
# Install Apache Bench if needed: apt-get install apache2-utils

# Test API endpoint (100 requests, 10 concurrent)
ab -n 100 -c 10 http://localhost:5000/api/health

# Test with authentication
ab -n 50 -c 5 -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/users
```

## Security Testing

### Test Authentication
- [ ] Missing token returns 401
- [ ] Invalid token returns 401
- [ ] Expired token returns 401
- [ ] Valid token returns 200

### Test Authorization
- [ ] User cannot access admin endpoints (gets 403)
- [ ] Manager cannot perform admin actions (gets 403)
- [ ] Cannot modify user role as manager (gets 403)

### Test Input Sanitization
- [ ] SQL injection attempts in search are handled
- [ ] XSS payloads in name field are sanitized
- [ ] File upload attempts are rejected

### Test Password Security
- [ ] Passwords are bcrypt hashed in database
- [ ] Password is never returned in API responses
- [ ] Old password cannot be used after change
- [ ] Password reset works correctly

## Regression Testing Checklist

After each code change, verify:
- [ ] All login flows work
- [ ] All CRUD operations work
- [ ] All role permissions work correctly
- [ ] No console errors
- [ ] No network errors in browser DevTools
- [ ] Database data is consistent
- [ ] Pagination works correctly
- [ ] Search/filters work correctly
- [ ] Responsive design on mobile

## Deployment Testing

### Test on Staging Environment
1. Deploy both backend and frontend
2. Point frontend to staging backend URL
3. Run full feature test suite
4. Test on multiple browsers (Chrome, Firefox, Safari, Edge)
5. Test on mobile device
6. Verify API response times (< 200ms)
7. Check database backup/recovery

### Pre-Production Checklist
- [ ] All environment variables are set correctly
- [ ] Database backups are enabled
- [ ] Error logging is configured
- [ ] HTTPS is enabled
- [ ] CORS is configured for frontend URL only
- [ ] Rate limiting is enabled
- [ ] Database indexes are optimized
- [ ] No debug logs in production code
