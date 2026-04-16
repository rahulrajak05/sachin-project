# User Management System Backend

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secrets
   ```

3. **Seed database (optional):**
   ```bash
   npm run seed
   ```
   This creates demo users:
   - Admin: `admin` / `admin123456`
   - Manager: `manager` / `manager123456`
   - User1: `user1` / `user123456`
   - User2: `user2` / `user123456`

4. **Start development server:**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (returns accessToken, refreshToken)
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user profile

### Users (Protected)
- `GET /api/users` - List users (admin/manager only)
- `GET /api/users/:id` - Get user details (admin/manager only)
- `POST /api/users` - Create user (admin only)
- `PATCH /api/users/:id` - Update user (admin/manager for non-admins)
- `DELETE /api/users/:id` - Deactivate user (admin only)
- `GET /api/users/me` - Get own profile
- `PATCH /api/users/me` - Update own profile

## Security Features

- JWT-based authentication (access + refresh tokens)
- Bcrypt password hashing
- RBAC (Admin, Manager, User roles)
- Input validation & sanitization
- Helmet for HTTP headers
- CORS with configurable origin
- Secure error handling
