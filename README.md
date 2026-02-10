# SkillNest - Online Learning Platform

A full-stack online learning platform built with React, Node.js, Express, and MongoDB Atlas.

![SkillNest Dashboard](https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800)

## 🚀 Features

### Student Features

- **User Authentication** - Register, login, and secure JWT-based sessions
- **Course Browsing** - Filter by category, level, duration, and search
- **Course Enrollment** - Enroll in courses with one click
- **My Courses** - Track enrolled courses and progress
- **Responsive Design** - Works on desktop, tablet, and mobile

### Admin Features

- **Admin Dashboard** - Overview of platform metrics
- **Course Management** - Add, edit, delete courses
- **User Management** - View and manage all users
- **Enrollment Tracking** - Monitor student enrollments
- **Revenue Analytics** - Track platform revenue

## 🛠️ Tech Stack

| Layer    | Technology                   |
| -------- | ---------------------------- |
| Frontend | React 18, Vite, Tailwind CSS |
| Backend  | Node.js, Express.js          |
| Database | MongoDB Atlas                |
| Auth     | JWT (JSON Web Tokens)        |

## 📁 Project Structure

```
rajnish/
├── backend/                 # Express.js API server
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── middleware/
│   │   └── auth.js         # JWT auth middleware
│   ├── models/
│   │   ├── Course.js       # Course schema
│   │   └── User.js         # User schema
│   ├── routes/
│   │   ├── auth.js         # Auth endpoints
│   │   ├── courses.js      # Course endpoints
│   │   └── users.js        # User endpoints
│   ├── scripts/
│   │   └── seed.js         # Database seeder
│   ├── .env                # Environment variables
│   ├── package.json
│   └── server.js           # Entry point
│
└── front/                   # React frontend
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Auth.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── CourseDetail.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   └── Home.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## ⚡ Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd rajnish
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/skillnest
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
```

### 3. Setup Frontend

```bash
cd front
npm install
```

### 4. Seed Database

```bash
cd backend
npm run seed
```

This creates:

- 18 sample courses
- Admin user
- Test student user

### 5. Run the Application

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

Server runs on `http://localhost:5000`

**Terminal 2 - Frontend:**

```bash
cd front
npm run dev
```

App runs on `http://localhost:5173`

## 🔐 Test Credentials

| Role    | Email                 | Password   |
| ------- | --------------------- | ---------- |
| Admin   | admin@skillnest.com   | admin123   |
| Student | student@skillnest.com | student123 |

## 📡 API Endpoints

### Authentication

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login`    | Login user        |
| GET    | `/api/auth/me`       | Get current user  |

### Courses

| Method | Endpoint                  | Description           |
| ------ | ------------------------- | --------------------- |
| GET    | `/api/courses`            | Get all courses       |
| GET    | `/api/courses/:id`        | Get single course     |
| GET    | `/api/courses/categories` | Get categories        |
| POST   | `/api/courses`            | Create course (Admin) |
| PUT    | `/api/courses/:id`        | Update course (Admin) |
| DELETE | `/api/courses/:id`        | Delete course (Admin) |

### Users

| Method | Endpoint                        | Description             |
| ------ | ------------------------------- | ----------------------- |
| POST   | `/api/users/enroll/:courseId`   | Enroll in course        |
| DELETE | `/api/users/unenroll/:courseId` | Unenroll from course    |
| GET    | `/api/users/enrolled`           | Get enrolled courses    |
| GET    | `/api/users/admin/all`          | Get all users (Admin)   |
| GET    | `/api/users/admin/stats`        | Get admin stats (Admin) |

## 🗄️ Database Schema

### User Model

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'student' | 'instructor' | 'admin',
  enrolledCourses: [ObjectId],
  createdAt: Date
}
```

### Course Model

```javascript
{
  title: String,
  description: String,
  category: String,
  level: 'Beginner' | 'Intermediate' | 'Advanced',
  duration: Number,
  price: Number,
  image: String,
  instructor: String,
  enrolledCount: Number
}
```

## 🎨 Screenshots

### Student Dashboard

- Course browsing with filters
- Search functionality
- Category navigation
- My Courses modal

### Admin Dashboard

- Platform overview metrics
- Recent enrollments
- Top performing courses
- Management sidebar

## 🔧 Environment Variables

| Variable    | Description               | Example           |
| ----------- | ------------------------- | ----------------- |
| PORT        | Backend server port       | 5000              |
| MONGODB_URI | MongoDB connection string | mongodb+srv://... |
| JWT_SECRET  | Secret for JWT signing    | your_secret_key   |
| JWT_EXPIRE  | Token expiration time     | 7d                |

## 📝 Scripts

### Backend

```bash
npm start      # Start production server
npm run dev    # Start with nodemon (dev)
npm run seed   # Seed database
```

### Frontend

```bash
npm run dev    # Start dev server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🚀 Deployment

### Backend (e.g., Railway, Render)

1. Set environment variables
2. Deploy from GitHub
3. Run `npm run seed` once

### Frontend (e.g., Vercel, Netlify)

1. Update API_URL in AuthContext.jsx
2. Build: `npm run build`
3. Deploy `dist` folder

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---