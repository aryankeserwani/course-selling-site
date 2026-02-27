# Course Selling Site

A full-stack web application for selling and managing online courses. This project provides a platform where instructors can create and sell courses, and students can purchase and access course content.

## Features

- **User Authentication**: Secure user registration and login using JWT (JSON Web Tokens)
- **Course Management**: Create, update, and delete courses
- **Course Purchasing**: Students can browse and purchase courses
- **User Roles**: Differentiate between instructors and students
- **Database Integration**: MongoDB for persistent data storage
- **RESTful API**: Clean and intuitive API endpoints

## Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Runtime**: Node.js
- **Package Manager**: npm

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB (local or cloud instance like MongoDB Atlas)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aryankeserwani/course-selling-site.git
   cd course-selling-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   Create a `.env` file in the root directory and add:
   ```
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key_here
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000`

## Project Structure

```
course-selling-site/
├── index.js           # Main server file
├── package.json       # Project dependencies and scripts
├── .env              # Environment variables (create this)
└── README.md         # Project documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create a new course (instructor only)
- `PUT /api/courses/:id` - Update course (instructor only)
- `DELETE /api/courses/:id` - Delete course (instructor only)

### Purchases
- `POST /api/purchases` - Purchase a course
- `GET /api/purchases` - Get user's purchased courses
- `GET /api/purchases/:id` - Get purchase details
