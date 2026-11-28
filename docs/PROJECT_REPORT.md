# 🚗 PROJECT REPORT
# ParkWise – Smart Parking Spot Finding System

## 1. Introduction

ParkWise is a web-based Smart Parking Spot Finding System designed to help users find parking locations and book parking spaces easily.

The application provides an interactive map, parking information, user authentication and an admin dashboard for managing parking activities.

## 2. Problem Statement

Finding available parking spaces can be difficult and time-consuming, especially in busy areas.

Traditional parking systems often require users to search for parking manually.

ParkWise aims to make parking discovery and booking easier through a centralized web application.

## 3. Objectives

The main objectives of ParkWise are:

- To help users find parking locations.
- To display parking locations on an interactive map.
- To provide an online parking booking facility.
- To manage user accounts securely.
- To provide an admin dashboard.
- To store and manage parking information using a database.

## 4. Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- React Leaflet
- Leaflet
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- JWT Authentication

### Database
- MongoDB Atlas
- Mongoose

## 5. System Modules

### 5.1 User Authentication Module

This module allows users to:
- Register a new account.
- Login to their account.
- Access features according to their account role.

### 5.2 Parking Search Module

Users can:
- View available parking locations.
- Explore parking locations on an interactive map.
- View individual parking details.

### 5.3 Booking Module

Users can:
- Select a parking location.
- Book a parking space.
- View their booking information.
- Check booking status.

### 5.4 Admin Module

The admin dashboard provides:
- Overview of parking activities.
- Parking location management.
- Booking management.
- Booking information and status monitoring.

## 6. System Architecture

ParkWise follows a client-server architecture.

**Frontend:** React.js provides the user interface.

**Backend:** Node.js and Express.js handle API requests and application logic.

**Database:** MongoDB stores user, parking and booking information.

### System Workflow

1. User opens the ParkWise website.
2. User registers or logs in.
3. User searches for parking locations.
4. The application displays parking information.
5. User selects a parking location and makes a booking.
6. Booking information is stored in MongoDB.
7. Admin can manage parking and booking information.

## 7. Database Design

The application uses three main database models:

| Model | Description |
|---|---|
| User | Stores user account information |
| Parking | Stores parking location information |
| Booking | Stores parking booking information |

## 8. Advantages

- Easy parking location discovery.
- Interactive map interface.
- Convenient online booking.
- Centralized parking information.
- Admin management facility.
- User-friendly web interface.

## 9. Future Scope

Possible future improvements include:

- Online payment integration.
- Real-time parking availability.
- Advanced parking search filters.
- Email and SMS notifications.
- Booking analytics and reports.
- Mobile application support.

## 10. Conclusion

ParkWise provides a convenient web-based solution for finding and booking parking spaces.

The project combines modern frontend technologies, backend APIs and database management to create a smart parking management platform.

It demonstrates how web technologies can be used to improve everyday parking management.

---

**Project Name:** ParkWise – Smart Parking Spot Finding System

**Project Category:** Web Application

**Project Type:** College Project