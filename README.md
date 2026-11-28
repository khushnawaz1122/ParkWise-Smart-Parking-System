# 🚗 ParkWise – Smart Parking Spot Finding System

ParkWise is a smart parking management web application that helps users find available parking locations, view parking details, and book parking spaces online. It also provides an admin dashboard to manage parking locations and bookings.

## ✨ Features

### 👤 User Features
- User Registration and Login
- Secure Authentication
- Find Parking Locations
- Interactive Map Integration
- View Parking Details
- Book Parking Spaces
- View My Bookings

### 🛠️ Admin Features
- Admin Dashboard
- Manage Parking Locations
- View Total Bookings
- Manage User Bookings
- Monitor Parking Activities

## 🧰 Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- React Leaflet
- Leaflet
- Lucide React
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## 📁 Project Structure

```text
ParkWise/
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
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/khushnawaz1122/ParkWise-Smart-Parking-System.git
```

```bash
cd ParkWise-Smart-Parking-System
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Add your own MongoDB Atlas connection string and a strong JWT secret.

### 3. Seed Sample Parking Data

```bash
npm run seed
```

### 4. Start Backend Server

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔗 API Routes

| Route | Description |
|---|---|
| `/api/health` | API Health Check |
| `/api/auth` | Authentication |
| `/api/parking` | Parking Locations |
| `/api/bookings` | Booking Management |
| `/api/admin` | Admin Operations |

## 🗄️ Database

ParkWise uses MongoDB Atlas to store application data.

Main database models:
- User
- Parking
- Booking

## 🔐 Security Notes

- Keep environment variables private.
- Never upload `.env` files.
- Use a strong JWT secret.
- Never publish database credentials.

## 🚀 Future Improvements

- Online Payment Integration
- Real-time Parking Availability
- Advanced Search and Filters
- Booking History and Analytics
- Email Notifications

## 👨‍💻 Developer

**Project Name:** ParkWise – Smart Parking Spot Finding System

**GitHub:** [khushnawaz1122](https://github.com/khushnawaz1122)

---

⭐ If you find this project interesting, consider giving it a star on GitHub!
