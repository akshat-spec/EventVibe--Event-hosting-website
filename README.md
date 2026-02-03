# EventVibe | Premium Fullstack Event Hosting Platform

EventVibe is a high-performance, full-stack event hosting and discovery platform designed with a focus on premium aesthetics and scalable architecture. This project showcases proficiency in modern web development, relational database design, and transactional logic.

![Hero Section](https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?auto=format&fit=crop&w=1200)

## 🚀 Key Features

- **JWT Authentication**: Secure user registration and login with HTTP-only cookies.
- **Role-Based Access Control (RBAC)**: Distinct permissions for Attendees and Organizers.
- **Transactional Booking System**: Atomic operations using Prisma Transactions to prevent overbooking and ensure data integrity.
- **Premium Glassmorphic UI**: High-end visual design using modern CSS backdrop filters and GSAP animations.
- **Advanced Searching & Filtering**: Efficient backend-driven search for event discovery.
- **Type-Safe Development**: Entire backend built with TypeScript for maximum reliability.

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES Modules), GSAP (Animations), Modern CSS (Glassmorphism).
- **Backend**: Node.js, Express.js, TypeScript.
- **Database**: SQLite (via Prisma ORM).
- **Security**: Bcrypt.js (Hashing), JWT (Authentication).

## 🏗️ Architecture

The project follows a **Service-Route-Controller** pattern to ensure clean separation of concerns:
- `app/controllers`: Handles HTTP requests and interface with services.
- `app/prisma`: Contains the database schema and client configuration.
- `app/routes`: Defines API endpoints and middleware applications.

## 🏁 Getting Started

1. **Install Dependencies**: `npm install`
2. **Database Setup**: `npx prisma db push`
3. **Run Server**: `npm run dev`
4. **Access UI**: Open `http://localhost:5000` in your browser.

## 👨‍💻 SDE Resume Highlights

> [!TIP]
> **Technical Complexity**: Implemented a concurrent booking system with transactional safety—ensuring no two users can book the last remaining seat simultaneously.
> 
> **Performance**: Used a build-less Vanilla JS approach for the frontend to achieve near-instantaneous load times and superior Lighthouse scores.
