# Shelfwise Library Management System
Shelfwise is a full-stack college library management application for students and administrators. It provides role-based authentication, email OTP verification, student profiles, book issuing and returns, overdue tracking, fine management, and administrative reporting.
## Screenshots
### Login
<img width="1470" height="956" alt="Screenshot 2026-12-17 at 12 55 29 AM" src="https://github.com/user-attachments/assets/42096794-ea09-4abf-973e-0dd25b4246cf" />
### Admin Dashboard
<img width="1470" height="956" alt="Screenshot 2026-12-17 at 12 56 42 AM" src="https://github.com/user-attachments/assets/66201548-83ef-4429-ae18-d13c7f0c003a" />

### Student and Issued Books Management
<img width="1470" height="956" alt="Screenshot 2026-12-17 at 12 56 49 AM" src="https://github.com/user-attachments/assets/2493251f-254d-4988-a900-2562b9fea5c1" />

## Features
### Student
- Student registration with email OTP verification
- Profile completion and profile editing
- Role-aware student login
- Protected student dashboard
- View available and issued books
- Track borrowed books, due dates, returns, and fines
### Administrator
- Admin login with protected routes
- Library-wide dashboard statistics
- Overdue attention list
- Search, filter, and review student accounts
- Export student and issued-book data to CSV
- Issue and return books
- Apply or clear fines
- Configure fine amount and interval
- Search students by roll number
## Tech Stack
| Area | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS, Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| Email OTP | Nodemailer, OTP Generator |
## Project Structure
```text
.
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controller/      # Authentication and library controllers
│   ├── middleware/      # JWT authentication and role authorization
│   ├── models/          # Mongoose models
│   ├── routes/          # Express API routes
│   └── server.js        # Backend entry point
├── frontent/
│   ├── public/
│   └── src/
│       ├── admin/       # Admin pages and layout
│       ├── users/       # Student pages and layout
│       ├── pages/       # Login, signup, and home pages
│       ├── shared/      # Authentication and library contexts
│       └── data/        # Frontend data helpers
└── docs/screenshots/
```
## Prerequisites
- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection string
- An email account that supports SMTP for OTP delivery
## Environment Variables
Create `backend/.env`:
```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/shelfwise
JWT_SECRET=replace_with_a_long_random_secret
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-email-app-password
```
## Installation
Clone the repository and install both applications:
```bash
git clone https://github.com/sujal-guptaa/Web-dev-Ese-Project.git
cd Web-dev-Ese-Project
cd backend
npm install
cd ../frontent
npm install
```
## Running the Project
Start the backend:
```bash
cd backend
npm start
```
The API will run at `http://localhost:8000`.
In a second terminal, start the frontend:
```bash
cd frontent
npm run dev
```
Open the URL printed by Vite, usually `http://localhost:5173`.
> The frontend currently uses `http://localhost:8000` as the API base URL. Keep the backend on port `8000` or update the API URLs in the frontend contexts and pages.
## API Overview
| Route | Purpose |
| --- | --- |
| `POST /api/auth/register` | Register a student and send an OTP |
| `POST /api/auth/verify-otp` | Verify the registration OTP |
| `POST /api/auth/complete-profile` | Add student profile details |
| `POST /api/auth/login` | Authenticate a student or administrator |
| `GET /api/auth/me` | Get the authenticated user's profile |
| `GET /api/students/search-by-roll` | Search for a student by roll number |
| `GET /api/books/issues` | List all issued-book records |
| `POST /api/books/issue-manual` | Issue books to a student |
| `PUT /api/books/issues/:id/return` | Record a book return |
| `PUT /api/books/issues/:id/fine` | Apply a fine |
| `PUT /api/books/issues/:id/clear-fine` | Clear a fine |
| `GET /api/books/fine-settings` | Get fine settings |
| `PUT /api/books/fine-settings` | Update fine settings |
All protected routes require:
```http
Authorization: Bearer <jwt-token>
```
