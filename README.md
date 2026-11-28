# Smart Parking Spot Finding System

Full-stack college project built with React + Vite, Node.js + Express, MongoDB + Mongoose, JWT authentication, and Leaflet/OpenStreetMap.

## Requirements
- Node.js 20+
- MongoDB Community Server or a MongoDB Atlas connection string
- npm

## 1. Configure the backend
```bash
cd server
cp .env.example .env
```
Edit `server/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

## 2. Install and start the backend
```bash
npm install
npm run seed
npm run dev
```
API runs at `http://localhost:5000`. The seed command creates sample parking locations and a demo administrator.

Demo admin:
- Email: `admin@parking.local`
- Password: `Admin123!`

Change this password and secret before using the project beyond a local demo.

## 3. Install and start the React frontend
Open another terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

## Features
- Register and sign in with JWT authentication
- Search parking places and view availability
- Interactive OpenStreetMap map with Leaflet
- View slot status and reserve an available slot
- View and cancel your own bookings
- Admin dashboard to add locations, add slots, and view/cancel bookings
- Server-side booking conflict checks

## Notes
- Availability is updated when bookings are created/cancelled; this is not connected to physical sensors.
- Map markers use sample coordinates in Kolkata. Replace them with real, verified coordinates for your deployment.
- This demo does not process real payments.
- For production, add HTTPS, rate limiting, email verification, stronger validation, audit logs, backups, and secure admin provisioning.
