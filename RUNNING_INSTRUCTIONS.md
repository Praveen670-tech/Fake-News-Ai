# Fake News AI - Running Instructions

## ✅ Setup Complete

Your application is now running with a basic HTML/CSS frontend (no React) while keeping the backend and database unchanged.

### Running Services

1. **Backend (Spring Boot)**
   - **URL:** http://localhost:9090
   - **Port:** 9090
   - **Status:** Running
   - **Database:** MySQL at localhost:3306

2. **Frontend**
  - **React Dev Server (recommended for development):** http://localhost:3000
  - **Port:** 3000
  - **Status:** Start with `npm start` in the `frontend-react` folder
  - **Alternative (static preview):** You can serve the `public` folder via a simple HTTP server (no React) for static preview

### Access the Application

- **Home Page:** http://localhost:3000
- **Login:** http://localhost:3000/login.html
- **Signup:** http://localhost:3000/signup.html
- **Dashboard:** http://localhost:3000/dashboard.html
- **Admin Panel:** http://localhost:3000/admin.html

### API Endpoints

The frontend communicates with the backend API at `http://localhost:9090/api` with the following endpoints:

- **Authentication**
  - POST `/auth/login` - User login
  - POST `/auth/signup` - User registration
  - POST `/auth/refresh-token` - Refresh JWT token

- **User**
  - GET `/user/profile` - Get user profile
  - PUT `/user/profile` - Update user profile
  - GET `/user/all` - Get all users

- **Admin**
  - GET `/admin/users` - Get all users (admin only)
  - DELETE `/admin/users/{userId}` - Delete user (admin only)
  - GET `/admin/statistics` - Get statistics (admin only)

### Technologies Used

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Fetch API for HTTP requests

**Backend:**
- Java 17
- Spring Boot 3.x
- Spring Security
- MySQL Database

### Files Modified

1. **api-client.js** - Fixed and completed API client implementation
2. **application.properties** - Changed backend port from 8080 to 9090 to avoid conflicts

### Features

✅ User Authentication (Login/Signup)
✅ User Dashboard
✅ Admin Panel (for admin users)
✅ Responsive Navigation
✅ JWT Token Management
✅ Secure API Requests with Bearer Token

### To Stop the Services

1. Press `Ctrl+C` in the backend terminal (Spring Boot)
2. Press `Ctrl+C` in the frontend terminal (Python HTTP Server)

### To Restart

Simply run the commands again in two separate terminals:

**Terminal 1 - Backend:**
```
cd d:\FAKE_NEWS_AI_PROJECT\backend-springboot
java -jar target/backend-springboot-0.0.1-SNAPSHOT.jar
```

**Terminal 2 - Frontend (React dev server - recommended):**
```
cd d:\FAKE_NEWS_AI_PROJECT\frontend-react
npm install
npm start
```

**Alternative - Serve static `public` folder (no React):**
```
cd d:\FAKE_NEWS_AI_PROJECT\frontend-react\public
python -m http.server 3000
```

---
**Date:** January 12, 2026
**Status:** ✅ Ready to Use
