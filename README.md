A modern, full-stack web application connecting drivers with nearby roadside assistance services in real-time. Features include GPS-based provider matching, intelligent chatbot support, and seamless booking management.
Features
Core Functionality

Real-time Service Provider Matching - Find nearby mechanics, towing services, and fuel delivery based on GPS location
AI-Powered Chat Assistant - Get instant help diagnosing vehicle issues and recommendations for services
Smart Booking System - Book services with real-time status tracking (pending, confirmed, completed, cancelled)
Category-based Search - Filter providers by service type (Battery, Towing, Fuel, Repairs)
Provider Profiles - View ratings, distance, ETA, contact information, and service offerings

User Experience

Geolocation-based service discovery
Distance and ETA calculations
Provider ratings and reviews
Mobile-responsive design
Real-time booking updates

Tech Stack

Backend

Runtime: Node.js with Express.js
Language: TypeScript
Database: PostgreSQL with Drizzle ORM
API: RESTful architecture

Frontend

Framework: React (Vite)
Routing: Client-side routing
UI: Modern, responsive interface

Development

Build Tool: Vite
Database Migrations: Drizzle Kit
Development Server: Hot Module Replacement (HMR)

Prerequisites

Node.js (v18 or higher)
PostgreSQL database
npm or yarn package manager

├── server/
│   ├── db.ts              # Database connection setup
│   ├── index.ts           # Express server entry point
│   ├── routes.ts          # API route definitions
│   ├── storage.ts         # Data access layer
│   └── vite.ts            # Vite integration
├── client/
│   └── src/               # React frontend source
├── shared/
│   └── schema.ts          # Shared TypeScript types and schemas
└── db/
    └── schema.ts          # Database schema definitions


API Endpoints
Service Categories

GET /api/categories - Get all service categories

Service Providers

GET /api/providers - Get nearby providers (query: latitude, longitude, categoryId)
GET /api/providers/:id - Get provider details with categories

Bookings

GET /api/bookings?userId=<id> - Get user bookings
POST /api/bookings - Create new booking
PATCH /api/bookings/:id/status - Update booking status

Chat

GET /api/chat/:userId - Get chat history
POST /api/chat - Send message (auto-generates bot response)

Users

POST /api/users - Register new user
GET /api/users/:id - Get user profile

Location

GET /api/location - Get mock location data

AI Chat Assistant
The built-in chatbot helps users with:

Battery issues diagnosis
Flat tire troubleshooting
Fuel delivery requests
Towing service guidance
General vehicle problem assessment

Automatically detects issue keywords and provides contextual assistance.
Database Schema
Tables:

users - User profiles
service_categories - Service types (Battery, Towing, etc.)
service_providers - Provider information and location
provider_services - Links providers to categories
bookings - Service bookings with status tracking
chat_messages - User chat history

