# Ride Hailing Frontend

React frontend application for the ride-hailing platform that integrates with User-Service and Ride-Service.

## Features

- User Authentication (Login/Register)
- Role-based access control (Customer/Captain)
- Customer Features:
  - Request a ride with source and destination coordinates
  - View ride history
- Captain Features:
  - View available rides
  - Accept rides

## Prerequisites

- Node.js 18+
- User-Service running on http://localhost:3000
- Ride-Service running on http://localhost:4002

## Setup

1. Install dependencies:
```bash
npm install
```

2. (Optional) Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update API URLs if your services run on different ports:
     ```
     VITE_USER_SERVICE_URL=http://localhost:3000
     VITE_RIDE_SERVICE_URL=http://localhost:4002
     ```

3. Start development server:
```bash
npm run dev
```

The app will be available at http://localhost:5173

## Configuration

### API URLs

Default API URLs are set in `src/config/api.js`. You can override them using environment variables:
- `VITE_USER_SERVICE_URL` - User-Service base URL (default: http://localhost:3000)
- `VITE_RIDE_SERVICE_URL` - Ride-Service base URL (default: http://localhost:4002)

### CORS Setup

Make sure your backend services allow CORS requests from the frontend:
- User-Service: Set `ALLOWED_ORIGINS` environment variable to include `http://localhost:5173`
- Ride-Service: Set `ALLOWED_ORIGINS` environment variable to include `http://localhost:5173`

## Usage

1. **Register a new account:**
   - Navigate to `/register`
   - Fill in your details (firstName, lastName, email, phone, password)
   - Select your role: `customer` or `captain`
   - Click Register

2. **Login:**
   - Navigate to `/login`
   - Enter your email and password
   - You'll be redirected to your role-specific dashboard

3. **Customer Dashboard:**
   - Request a ride by entering source and destination coordinates (longitude, latitude)
   - View your ride history

4. **Captain Dashboard:**
   - View all available rides (auto-refreshes every 5 seconds)
   - Accept rides by clicking the "Accept Ride" button

## Build

```bash
npm run build
```

The build output will be in the `dist` directory.

## Project Structure

```
Frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── CustomerDashboard.jsx
│   │   ├── CaptainDashboard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/             # React Context
│   │   └── AuthContext.jsx
│   ├── services/            # API service layer
│   │   ├── authService.js
│   │   └── rideService.js
│   ├── config/              # Configuration
│   │   └── api.js
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── package.json
├── vite.config.js
└── README.md
```

