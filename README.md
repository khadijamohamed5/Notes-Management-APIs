## 📌 Notes Management API
A simple backend API built with Node.js, Express, and MongoDB using Mongoose.
This project demonstrates clean architecture principles with separation of concerns (Controller, Service, Repository).Includes Docker support and API documentation via Postman.

## 🚀 Features
- User Authentication (Signup & Login)
- Notes CRUD Operations
- Ownership Authorization (users can only access their own notes)
- Pagination
- Search notes by content
- Aggregation with user data
- Clean architecture (Controller - Service - Repository)
- Secure authentication using JWT
- Structured error handling

# 🛠️ Tech Stack
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Joi Validation

## 🐳 Docker Support
This project is fully dockerized.
```shell
docker-compose build 
docker-compose up
```
## 🗄️ Database
This project uses MongoDB Atlas (cloud database).

## Installation
npm install

## 🔐 Environment Variables
Create .env file:
PORT=3000
DB_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

## 📮 API Documentation (Postman)
You can explore and test all API endpoints using Postman:
👉 https://documenter.getpostman.com/view/29542010/2sBXiri8MM