# Event Ticket Booking System

A full-stack web app where users can browse events, book tickets and manage their bookings, and admins can manage events. Built for the Incubyte TDD Kata.

## Features

**Users**
- Register and log in (JWT authentication)
- View upcoming events
- Search and filter events by name, venue, category, date and price
- Book tickets (choose how many); Book button is disabled if the event is sold out or already started
- My Bookings page with a Cancel option (only before the event starts)

**Admin**
- Add, edit and delete events
- Add seats to an event
- See who booked each event
- Deleting an event cancels its bookings and shows the reason to customers

## Tech Stack

- **Frontend:** React, React Router, Tailwind CSS
- **Backend:** Node.js, Express (REST API)
- **Database:** MongoDB / PostgreSQL (update to match your project)
- **Auth:** JWT

## Project Structure

```
event-ticket-booking/
├── backend/     # API, database, business logic, tests
├── frontend/    # React application
├── prompts/     # AI chat history
└── README.md
```

## Getting Started

### 1. Clone
```bash
git clone https://github.com/udaynandaniya/event-ticket-booking.git
cd event-ticket-booking
```

### 2. Run the backend
```bash
cd backend
npm install
```
Create a `.env` file:
```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```
Start the server:
```bash
npm run dev
```

### 3. Run the frontend
```bash
cd frontend
npm install
```
Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the app:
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
| GET | `/api/bookings/me` | My bookings | User |
| POST | `/api/bookings/:id/cancel` | Cancel booking | Owner |

## Business Rules

- Event code must be unique.
- Tickets must be a whole number, at least 1, and not more than the seats available.
- Past events cannot be booked.
- Each booking stores user, event, tickets, total price, booking time and status (confirmed or cancelled).
- Only the booking owner can cancel, and only before the event starts. Cancelling returns the seats. A booking cannot be cancelled twice.
- Event start must be tomorrow or later, and end must be after start.


## Screenshots

| Page | Screenshot |
|---|---|
| Login | ![Login](screenshots/login.png) |
| Events | ![Events](screenshots/events.png) |
| My Bookings | ![My Bookings](screenshots/my-bookings.png) |
| Admin Panel | ![Admin](screenshots/admin.png) |

## My AI Usage

**Tools used:** Claude (Anthropic)

**How I used them:**
- Learned the TDD (Red, Green, Refactor) workflow.
- Reviewed my React admin page and improved the event form date validation (no past dates, end date after start date).
- Helped draft this README.

**Reflection:** AI saved time on boilerplate and helped me catch edge cases, but I reviewed and tested everything myself. Add your own thoughts here.

The full chat history is in the [`prompts/`](./prompts) folder.

## Author

Uday Nandaniya - [GitHub](https://github.com/udaynandaniya)
