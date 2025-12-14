## Node.js Day 10 – JWT Authentication + Role Based Access Control (RBAC)

## Features

User Registration
User Login
Password hashing using bcryptjs
JWT based authentication
Role Based Access Control (Admin / User)
Protected routes using middleware   
MongoDB with Mongoose


## Tech Stack

Node.js
Express.js
MongoDB
Mongoose
JWT (jsonwebtoken)
bcryptjs
dotenv


## Installation & Setup

#Install Dependencies
npm install

## Setup Environment Variables
PORT=3000
MONGO_URI=mongodb://localhost:27017/node-day10
JWT_SECRET=supersecretjwtkey

## API Endpoints
1.Register User
POST /api/register
{
"name": "Deepak",
"email": "deepak@gmail.com",
"password": "123456"
}

2.Login User
POST /api/login
{
"email": "deepak@gmail.com",
"password": "123456"
}

Response will contain JWT Token


## User Profile (Protected)
GET /api/profile

Headers:
Authorization: Bearer <JWT_TOKEN>

## Admin Dashboard (Admin Only)
GET /api/admin/dashboard
Headers:
Authorization: Bearer <JWT_TOKEN>

## change user role to admin 
db.users.updateOne(
{ email: "deepak@gmail.com" },
{ $set: { role: "admin" } }
)




