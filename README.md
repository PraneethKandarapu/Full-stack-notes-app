# Full-Stack Notes App

A full-stack notes application built while learning backend and full-stack web development.

The application provides user authentication using JWT and allows authenticated users to create, view, update, and delete their own notes.

## Features

### Authentication

- User registration
- User login
- Password hashing with bcrypt
- JWT-based authentication
- Protected routes
- User-specific notes
- Logout functionality

### Notes

- Create notes
- View all notes
- View a single note
- Update notes
- Delete notes
- Notes are associated with the authenticated user
- Users can only access their own notes

### Frontend

- Login and signup interface
- Notes dashboard
- Create note form
- Notes displayed as cards
- Edit and delete functionality
- JWT stored in localStorage
- Responsive layout
- Vanilla HTML, CSS, and JavaScript

## Tech Stack

### Frontend

- HTML
- CSS
- JavaScript
- Fetch API
- LocalStorage

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv
- CORS

## Project Structure

Full-stack-notes-app/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── noteController.js
│   │
│   ├── middlewares/
│   │   ├── authenticateToken.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Note.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── noteRoutes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
