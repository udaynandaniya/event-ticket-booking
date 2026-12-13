# Event Ticket Booking System

A full-stack web application where users can browse events, book tickets, and manage their bookings, while administrators can manage events.

**Built for the Incubyte TDD Kata.**

## Live Demo

**Frontend:** https://event-ticket-booking-bay.vercel.app/

**Backend API:** https://event-ticket-booking-snmy.onrender.com/

## Features

### Users
- Register and log in using JWT authentication.
- View upcoming events.
- Search and filter events by name, venue, category, date, and price.
- Book tickets by selecting the required quantity.
- Booking is disabled if an event is sold out or has already started.
- View bookings on the My Bookings page.
- Cancel bookings before the event starts.

### Admin
- Add, edit, and delete events.
- Add seats to existing events.
- View users who booked each event.
- Deleting an event cancels its bookings and displays the cancellation reason to customers.

## Tech Stack

- **Frontend:** React, React Router, Tailwind CSS
- **Backend:** Node.js, Express.js (REST API)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT
- **Deployment:** Vercel (Frontend), Render (Backend)
- **Database Hosting:** Neon PostgreSQL

## Project Structure

```text
event-ticket-booking/
├── backend/       # API, database, business logic
├── frontend/      # React application
├── prompts/       # AI chat history
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/udaynandaniya/event-ticket-booking.git
cd event-ticket-booking
```

### 2. Run the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
DATABASE_URL=your_database_url
DIRECT_URL=your_direct_database_url
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Generate the Prisma Client and apply migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

Start the backend:

```bash
npm run dev
```

### 3. Run the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register | Public |
| POST | `/api/auth/login` | Login | Public |
| GET | `/api/events` | List upcoming events | User |
| GET | `/api/events/search` | Search events | User |
| POST | `/api/events` | Add event | Admin |
| PUT | `/api/events/:id` | Update event | Admin |
| DELETE | `/api/events/:id` | Delete event | Admin |
| POST | `/api/events/:id/add-seats` | Add seats | Admin |
| POST | `/api/events/:id/book` | Book tickets | User |
| GET | `/api/bookings/me` | View my bookings | User |
| POST | `/api/bookings/:id/cancel` | Cancel booking | Owner |

## Business Rules

- Every event must have a unique event code.
- Ticket quantity must be a whole number, at least 1, and cannot exceed available seats.
- Past events cannot be booked.
- Each booking stores the user, event, ticket quantity, total price, booking time, and booking status.
- Only the booking owner can cancel a booking.
- Bookings can only be cancelled before the event starts.
- Cancelling a booking restores the available seats.
- A booking cannot be cancelled more than once.
- Event start dates must be tomorrow or later.
- Event end dates must be after the start date.

## Demo Accounts

The following accounts are intended for testing the deployed application:

| Role | Email | Password
|---|---|
| Admin | `udaynandaniya5@gmail.com` | 123456789
| User | `udaynandaniya89@gmail.com` | 123456789
| User | `ritesh@gmail.com` | 123456789
| User | `codehubvibe@gmail.com` | 123456789
 
For security, demo passwords are == 123456789
## Screenshots

| Page | Screenshot |
|---|---|
| Login | ![Login](screenshots/login.png) |
| Events | ![Events](screenshots/events.png) |
| My Bookings | ![My Bookings](screenshots/my-bookings.png) |
| Admin Panel | ![Admin](screenshots/admin.png) |

## My AI Usage

**Tool used:** Claude (Anthropic)

**How I used it:**
- Learned the TDD (Red, Green, Refactor) workflow.
- Reviewed the React admin page and improved event form date validation.
- Used AI assistance while drafting and improving project documentation.

**Reflection:**

AI helped speed up boilerplate development and identify edge cases. I reviewed the generated suggestions and worked on implementing and understanding the application.

The full chat history is available in the [`prompts/`](./prompts) folder.

## Author

**Uday Nandaniya**

- GitHub: https://github.com/udaynandaniya
