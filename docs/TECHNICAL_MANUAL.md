# ⚙️ TECHNICAL MANUAL
# ParkWise – Smart Parking Spot Finding System

## 1. Introduction

This document describes the technical architecture, technologies, database structure and installation process of the ParkWise application.

## 2. Technology Stack

### Frontend
- React.js – User interface development
- Vite – Frontend development server
- React Router DOM – Page navigation
- React Leaflet – Interactive map integration
- Leaflet – Map functionality
- Axios – API communication
- Lucide React – Icons

### Backend
- Node.js – JavaScript runtime
- Express.js – Backend framework
- JWT – Authentication
- Mongoose – MongoDB object data modelling

### Database
- MongoDB Atlas – Cloud database

## 3. System Architecture

ParkWise follows a three-layer architecture.

1. Presentation Layer – React frontend.
2. Application Layer – Express and Node.js backend.
3. Data Layer – MongoDB database.

The frontend communicates with the backend through REST APIs. The backend processes requests and interacts with MongoDB.

## 4. Project Directory Structure

```text
smart-parking-system/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── styles.css
│   ├── package.json
│   └── .env.example
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── seed.js
│   ├── package.json
│   └── .env.example
│
├── docs/
├── screenshots/
├── .gitignore
└── README.md
```

## 5. Database Design

The application uses MongoDB with Mongoose.

### User Model
Stores user account information and role details.

### Parking Model
Stores parking location information and related parking details.

### Booking Model
Stores booking information, selected parking space and booking status.

## 6. Backend API Structure

The backend provides the following API route groups:

| API Endpoint | Purpose |
|---|---|
| `/api/health` | Server health check |
| `/api/auth` | User authentication |
| `/api/parking` | Parking information |
| `/api/bookings` | Booking operations |
| `/api/admin` | Admin operations |

## 7. Authentication

JWT-based authentication is used to manage user sessions.

The backend verifies authentication tokens and applies role-based access restrictions to protected operations.

## 8. Environment Configuration

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the client folder if required by the API configuration.

```env
VITE_API_URL=http://localhost:5000/api
```

Never upload real environment variables or database credentials to GitHub.

## 9. Installation and Execution

### Backend

```bash
cd server
npm install
npm run seed
npm run dev
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### Application URLs

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## 10. Security Considerations

- Use strong JWT secrets.
- Keep database credentials private.
- Protect admin routes.
- Validate user input.
- Never commit `.env` files.

## 11. Conclusion

ParkWise uses modern web development technologies to provide parking discovery, booking and administration features through a centralized application.

---

**Project:** ParkWise – Smart Parking Spot Finding System

**Document:** Technical Manual