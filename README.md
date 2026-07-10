# RBAC OTP Backend

## Features

- OTP Login
- JWT Authentication
- Role-Based Access Control (RBAC)
- User Management
- Activity Logging

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

## Installation

npm install

## Environment Variables

Create a .env file using .env.example

## Run Project

npm run dev

## APIs

POST /auth/send-otp

POST /auth/verify-otp

GET /users/profile

GET /users

POST /users

PATCH /users/:id/role

DELETE /users/:id

GET /logs

GET /logs/login

## Sample Users

Super Admin
9999999999

Admin
8888888888

Manager
7777777777

User
6666666666