# Hotel Room Booking and Management System

A full-stack web application for browsing rooms, making bookings, and managing a single hotel property. Includes role-based access (Admin / User), search & availability checking, wishlists, email notifications, and an admin analytics dashboard.

## Tech Stack

- **Frontend:** React.js, React Router, Bootstrap 5, Chart.js
- **Backend:** Java 17, Spring Boot 3, Spring MVC, Spring Security (JWT), Hibernate/JPA
- **Email:** Spring Boot Starter Mail (JavaMailSender)
- **Database:** H2 (in-memory, default) or MySQL

## Project Structure

```
hotel-booking-system/
├── backend/     Spring Boot REST API
└── frontend/    React single-page app
```

## Getting Started

### 1. Backend (Spring Boot)

Requirements: Java 17+, Maven.

```bash
cd backend
mvn spring-boot:run
```

The API runs on `http://localhost:8080`. By default it uses an in-memory **H2** database (no setup needed), with the console available at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:hoteldb`).

On first run, a seed script creates:
- Admin login: `admin@hotel.com` / `admin123`
- 4 sample rooms

**To use MySQL instead:**
1. Create a database (or let the app auto-create it) and update credentials in `src/main/resources/application-mysql.properties`.
2. Run with the `mysql` profile:
   ```bash
   mvn spring-boot:run -Dspring-boot.run.profiles=mysql
   ```

**To enable real email notifications:**
Edit `application.properties`:
```
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
app.mail.enabled=true
```
(Use an app password if using Gmail — not your regular password.) With `app.mail.enabled=false` (default), emails are just logged to the console instead of sent, so you can test the whole flow without SMTP setup.

### 2. Frontend (React)

Requirements: Node.js 18+.

```bash
cd frontend
npm install
npm start
```

The app runs on `http://localhost:3000` and talks to the backend at `http://localhost:8080/api` (configurable via `REACT_APP_API_URL` env variable).

## Core Features

**User**
- Register / login (JWT-based auth)
- Browse & search rooms by type, price, and date range
- Check real-time availability for chosen dates
- Book a room, view booking history, cancel a booking
- Save rooms to a wishlist

**Admin**
- Add / update / delete rooms
- View & update the status of any booking (Confirmed / Cancelled / Completed)
- Dashboard with total bookings, total revenue, and charts (bookings by status, bookings by room type)

**System**
- Email notification sent on booking confirmation and cancellation
- Role-based route/API protection (ADMIN vs USER)

## Main API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login, returns JWT | Public |
| GET | `/api/rooms` | List all rooms | Public |
| GET | `/api/rooms/search?type=&minPrice=&maxPrice=&checkIn=&checkOut=` | Search rooms | Public |
| GET | `/api/rooms/{id}/availability?checkIn=&checkOut=` | Check availability | Public |
| POST | `/api/rooms` | Add room | Admin |
| PUT | `/api/rooms/{id}` | Update room | Admin |
| DELETE | `/api/rooms/{id}` | Delete room | Admin |
| POST | `/api/bookings` | Book a room | User |
| GET | `/api/bookings/my` | My booking history | User |
| PUT | `/api/bookings/{id}/cancel` | Cancel a booking | User/Admin |
| PUT | `/api/bookings/{id}/status` | Set booking status | Admin |
| GET | `/api/bookings/all` | All bookings | Admin |
| GET/POST/DELETE | `/api/wishlist` | Manage wishlist | User |
| GET | `/api/dashboard` | Revenue & booking analytics | Admin |

All endpoints (except `/api/auth/**` and public room browsing) require a `Authorization: Bearer <token>` header.

## Testing with Postman

1. Register or log in via `/api/auth/register` or `/api/auth/login` to get a JWT.
2. Set the token as a Bearer token in Postman's Authorization tab for subsequent requests.
3. Test admin-only endpoints using the seeded admin account.

## Notes

- The `ddl-auto=update` setting auto-creates/updates tables on startup — fine for development; use migrations (e.g. Flyway) for production.
- Update `app.jwt.secret` in `application.properties` before deploying to production.
- CORS is configured for `http://localhost:3000` — update `SecurityConfig` if hosting the frontend elsewhere.
