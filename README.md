# Frontend React Application for Fake News AI

This is the React frontend for the Fake News AI Detection Platform.

## Features

- **User Authentication**: Login and signup functionality
- **Dashboard**: Main user interface with news analysis capabilities
- **Admin Panel**: User management for administrators
- **Responsive Design**: Works on desktop and mobile devices
- **API Integration**: Seamless communication with Spring Boot backend

## Project Structure

```
frontend-react/
├── public/
│   └── index.html          # Main HTML template
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Navbar.js      # Navigation bar
│   │   └── Navbar.css
│   ├── pages/             # Page components
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Dashboard.js
│   │   └── AdminPanel.js
│   ├── services/          # API services
│   │   └── api.js         # Axios API client
│   ├── App.js             # Main App component with routing
│   ├── App.css
│   ├── index.js           # React entry point
│   └── index.css          # Global styles
└── package.json           # Dependencies and scripts
```

## Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Configure API endpoint**:
Create a `.env` file in the project root:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Running the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

This creates a production-ready build in the `build/` directory.

## Available Routes

- `/` - Home/Dashboard
- `/login` - Login page
- `/signup` - Sign up page
- `/dashboard` - User dashboard (protected)
- `/admin` - Admin panel (admin only)

## API Endpoints Used

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/refresh-token` - Token refresh

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/all` - Get all users

### Admin
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/{userId}` - Delete user
- `POST /api/admin/users/{userId}/promote` - Promote to admin

## Technologies Used

- **React 18.2.0** - UI framework
- **React Router 6.15.0** - Client-side routing
- **Axios 1.6.0** - HTTP client
- **CSS3** - Styling

## Notes

- The app uses localStorage to persist authentication tokens
- JWT Bearer tokens are automatically added to API requests
- The app is fully responsive and mobile-friendly
- Error handling is implemented for all API calls
