# TaskFlow – Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize, manage, and track their daily tasks through a clean and user-friendly dashboard.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Personal task management
- Create, edit, and delete tasks
- Update task status:
  - Pending
  - In Progress
  - Completed
- Set task priorities:
  - Low
  - Medium
  - High
- Set task due dates
- Dashboard with task statistics
- Profile settings to update full name
- User-specific task access
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt.js

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/pruthvi-45/TaskFlow.git
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own configuration. Never share or commit your actual credentials.

### 4. Start the backend

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## Authentication and Security

- Passwords are hashed before being stored.
- JWT tokens are used for authentication.
- Protected routes require valid authentication.
- Users can access only their own tasks.
- Environment variables are used for sensitive configuration.

## Future Improvements

- Task search and filtering
- Task sorting
- Email notifications
- Dark mode
- Enhanced analytics

## Author

**Pruthvi**

GitHub: https://github.com/pruthvi-45/TaskFlow

---

Built as a full-stack software development project.