# ParkWise – API Documentation

## 1. Introduction

ParkWise is a Smart Parking Spot Finding System that provides REST APIs for user authentication, parking location discovery, slot booking, booking management and administrative operations.

The backend connects the frontend application with the MongoDB database and handles all application requests.

### 1.1 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### 1.2 Base URL

**Local Development URL:**

```text
http://localhost:5000/api
```

All API request and response bodies use JSON format.

---

## 2. Health Check API

The Health Check API checks whether the backend server is running properly.

### 2.1 Check Backend Status

- **Method:** GET
- **Endpoint:** `/api/health`
- **Access:** Public

**Success Response:** `200 OK`

```json
{
  "status": "ok",
  "message": "Smart Parking API is running"
}
```

---

## 3. Authentication APIs

Base Path: `/api/auth`

These APIs allow users to register, log in and retrieve their account information.

### 3.1 Register User

- **Method:** POST
- **Endpoint:** `/api/auth/register`
- **Access:** Public

**Description:**

Creates a new user account in the system.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response:** `201 Created`

Returns a JWT token and user information.

**Possible Error Responses:**

- `400 Bad Request` – Missing name, email or password shorter than 8 characters.
- `409 Conflict` – Email is already registered.

### 3.2 Login User

- **Method:** POST
- **Endpoint:** `/api/auth/login`
- **Access:** Public

**Description:**

Authenticates an existing user using email and password.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response:** `200 OK`

Returns a JWT token and user information.

**Possible Error Response:**

- `401 Unauthorized` – Incorrect email or password.

### 3.3 Get Current User

- **Method:** GET
- **Endpoint:** `/api/auth/me`
- **Access:** Authenticated users

**Description:**

Returns the information of the currently logged-in user.

**Success Response:** `200 OK`

Returns:
- User ID
- Name
- Email
- Role

---

## 4. Parking APIs

Base Path: `/api/parking`

These APIs allow users to find parking locations and view their details.

### 4.1 Get All Parking Locations

- **Method:** GET
- **Endpoint:** `/api/parking`
- **Access:** Public

**Description:**

Returns all parking locations stored in the database.

**Optional Query Parameter:**

```text
/api/parking?search=kolkata
```

**Features:**

- Searches parking locations by name or address.
- Search is case-insensitive.
- Results are sorted by creation date, newest first.
- Returns parking and slot information.

**Additional Response Fields:**

- `availableCount` – Number of available parking slots.
- `totalCount` – Total number of parking slots.

### 4.2 Get Parking Details

- **Method:** GET
- **Endpoint:** `/api/parking/:id`
- **Access:** Public

**Description:**

Returns complete details of a specific parking location.

**Example:**

```text
GET /api/parking/PARKING_ID
```

**Success Response:** `200 OK`

Returns the selected parking location details.

**Possible Error Response:**

- `404 Not Found` – Parking location not found.

---

## 5. Booking APIs

Base Path: `/api/bookings`

All booking APIs require user authentication.

### 5.1 Get My Bookings

- **Method:** GET
- **Endpoint:** `/api/bookings/mine`
- **Access:** Authenticated users

**Description:**

Returns all bookings created by the currently logged-in user.

**Features:**

- Displays the user's booking records.
- Includes parking name and address.
- Sorts bookings by creation date, newest first.

**Success Response:** `200 OK`

Returns an array of booking records.

### 5.2 Create a Booking

- **Method:** POST
- **Endpoint:** `/api/bookings`
- **Access:** Authenticated users

**Description:**

Allows a user to reserve a parking slot for a selected time period.

**Request Body:**

```json
{
  "parkingId": "PARKING_ID",
  "slotId": "SLOT_ID",
  "startTime": "2026-12-01T10:00:00",
  "endTime": "2026-12-01T12:00:00"
}
```

**Validation Rules:**

1. Parking ID and slot ID must be valid MongoDB ObjectIds.
2. Start time must be in the future.
3. End time must be later than start time.
4. The selected parking location must exist.
5. The selected parking slot must exist.
6. The selected slot must not have an overlapping confirmed booking.

**Success Response:** `201 Created`

Returns the newly created booking with parking name and address.

**Possible Error Responses:**

- `400 Bad Request` – Invalid parking ID, slot ID or time information.
- `404 Not Found` – Parking location or slot not found.
- `409 Conflict` – The selected slot is already booked for that time.

**Price Calculation:**

```text
Total Price = Rounded-up Booking Hours × Price Per Hour
```

The system uses `Math.ceil()` to calculate the booking hours.

### 5.3 Cancel a Booking

- **Method:** PATCH
- **Endpoint:** `/api/bookings/:id/cancel`
- **Access:** Authenticated users and admins

**Description:**

Allows a user to cancel their own booking. Admin users can also cancel bookings.

**Example:**

```text
PATCH /api/bookings/BOOKING_ID/cancel
```

**Success Response:** `200 OK`

Returns the updated booking with cancelled status.

**Possible Error Responses:**

- `403 Forbidden` – User is not allowed to cancel this booking.
- `404 Not Found` – Booking not found.

If a booking is already cancelled, the existing booking is returned.

---

## 6. Admin APIs

Base Path: `/api/admin`

All admin APIs require authentication and admin authorization.

### 6.1 Get Dashboard Statistics

- **Method:** GET
- **Endpoint:** `/api/admin/stats`
- **Access:** Admin only

**Description:**

Returns important statistics used by the Admin Dashboard.

**Success Response:** `200 OK`

**Example Response:**

```json
{
  "locations": 3,
  "bookings": 10,
  "users": 8,
  "totalSlots": 60,
  "availableSlots": 45
}
```

**Response Fields:**

- `locations` – Total number of parking locations.
- `bookings` – Total number of confirmed bookings.
- `users` – Total number of users with the user role.
- `totalSlots` – Total number of parking slots.
- `availableSlots` – Number of currently available slots.

### 6.2 Add Parking Location

- **Method:** POST
- **Endpoint:** `/api/admin/parking`
- **Access:** Admin only

**Description:**

Allows an administrator to add a new parking location.

**Request Body:**

```json
{
  "name": "City Parking",
  "address": "Kolkata, West Bengal",
  "latitude": 22.5726,
  "longitude": 88.3639,
  "pricePerHour": 30,
  "slotCount": 20
}
```

**Validation Rules:**

1. Name and address are required.
2. Latitude and longitude must be valid numbers.
3. Price per hour cannot be negative.
4. Slot count must be an integer.
5. Slot count must be between 1 and 200.

**Automatic Slot Generation:**

The system automatically creates parking slots with numbers such as:

```text
A1, A2, A3, A4, A5 ...
```

All newly created slots are initially marked as available.

**Success Response:** `201 Created`

Returns the newly created parking location.

**Possible Error Response:**

- `400 Bad Request` – Invalid parking location details or slot count.

### 6.3 Get All Bookings

- **Method:** GET
- **Endpoint:** `/api/admin/bookings`
- **Access:** Admin only

**Description:**

Allows administrators to view all bookings in the system.

**Features:**

- Displays all booking records.
- Includes user name and email.
- Includes parking name and address.
- Sorts bookings by creation date, newest first.

**Success Response:** `200 OK`

Returns an array of booking records.

---

## 7. API Endpoint Summary

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/health` | Check backend status | Public |
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | User login | Public |
| GET | `/api/auth/me` | Get current user | User |
| GET | `/api/parking` | Get all parking locations | Public |
| GET | `/api/parking/:id` | Get parking details | Public |
| GET | `/api/bookings/mine` | Get own bookings | User |
| POST | `/api/bookings` | Create a booking | User |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking | User/Admin |
| GET | `/api/admin/stats` | Get dashboard statistics | Admin |
| POST | `/api/admin/parking` | Add parking location | Admin |
| GET | `/api/admin/bookings` | Get all bookings | Admin |

---

## 8. Authentication and Security

ParkWise uses several security mechanisms to protect user accounts and application data.

### 8.1 JWT Authentication

- JSON Web Token is used for user authentication.
- Tokens are generated after successful registration or login.
- Token expiry is set to 7 days.
- Protected routes use authentication middleware.

### 8.2 Password Protection

- Passwords are hashed using bcryptjs.
- Password hashing uses 12 salt rounds.
- Plain-text passwords are not returned in user API responses.

### 8.3 Role-Based Authorization

- Normal users can access their own booking operations.
- Admin users can access administrative APIs.
- Users cannot cancel another user's booking.
- Admins can cancel bookings belonging to other users.

### 8.4 Booking Validation

- Validates parking and slot IDs.
- Checks booking time information.
- Prevents overlapping confirmed bookings for the