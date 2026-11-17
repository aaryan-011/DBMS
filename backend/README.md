# Movie Ticket Booking System - Backend

Spring Boot 3 REST API backend connecting to MySQL for the Movie Ticket Booking semester project.

---

## 🛠️ Tech Stack
- **Framework:** Spring Boot 3.2.5 (Java 17 / 25 compatible)
- **Database:** MySQL 8 (`movie_booking`)
- **ORM / Persistence:** Spring Data JPA / Hibernate
- **Security:** Spring Security + Stateless JWT Authentication
- **Utilities:** Project Lombok, Jakarta Validation

---

## ⚙️ Configuration Setup

Before running the application, update [application.properties](file:///c:/Users/Aaryan/OneDrive/Desktop/DBMS%20PROJECT/backend/src/main/resources/application.properties):

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/movie_booking?useSSL=false&serverTimezone=Asia/Kolkata&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

> **Note on DDL:** `spring.jpa.hibernate.ddl-auto=validate` is configured so Hibernate validates entities against your schema (`DATABASE.sql`) without altering it.

---

## 🚀 Running the Backend

From the `backend` directory:

```powershell
cd "c:\Users\Aaryan\OneDrive\Desktop\DBMS PROJECT\backend"
mvn spring-boot:run
```

Or build the runnable JAR:
```powershell
mvn clean package -DskipTests
java -jar target/movie-booking-backend-1.0.0.jar
```

Server runs on: **`http://localhost:8080`**

---

## 📡 API Endpoints Overview

All responses follow the unified envelope:
```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

### 1. Authentication (`/api/auth`)
- `POST /api/auth/register` - Register a new user (`name`, `email`, `phone`, `password`). Returns JWT token.
- `POST /api/auth/login` - Authenticate (`email`, `password`). Returns JWT token.

### 2. Movies (`/api/movies`) - *Public*
- `GET /api/movies` - List all movies. Supports query parameters `?search=keyword` or `?language=Hindi`.
- `GET /api/movies/{id}` - Details of a single movie including genres.

### 3. Cities & Theatres - *Public*
- `GET /api/cities` - List all cities ordered by name.
- `GET /api/theatres/city/{cityId}` - List theatres in a given city.

### 4. Shows & Seats - *Public*
- `GET /api/shows/movie/{movieId}/city/{cityId}` - Available shows for a movie in a city with live available seat counts.
- `GET /api/shows/{showId}/seats` - Full seat grid layout with pricing, seat type (`regular`, `premium`, `recliner`), and status (`available`, `locked`, `booked`).

### 5. Bookings (`/api/bookings`) - *Requires Bearer Token*
- `POST /api/bookings` - Create a booking reservation (Locks selected seats for 10 minutes, status `pending`).
  - Request body: `{ "showId": 1, "showSeatIds": [10, 11] }`
- `GET /api/bookings/my` - Fetch booking history for logged-in user.
- `GET /api/bookings/{id}` - Fetch single booking details.
- `PUT /api/bookings/{id}/cancel` - Cancel a booking and immediately release seats back to `available`.

### 6. Payments (`/api/payments`) - *Requires Bearer Token*
- `POST /api/payments` - Process payment for a pending booking (`method`: `upi`, `card`, `netbanking`, or `wallet`). Confirms booking and transitions seats to `booked`.
- `GET /api/payments/booking/{bookingId}` - Get payment history for a specific booking.

---

## 🌐 Connecting with the Frontend

- CORS is pre-configured for `http://localhost:3000`, `http://localhost:5173` (Vite), and `http://localhost:5500` (Live Server).
- Attach JWT token in protected headers:
  ```http
  Authorization: Bearer <TOKEN>
  ```
