# E-Commerce Admin Dashboard

A full-stack modern E-Commerce Admin Dashboard designed akin to Shopify, built with React, Node.js (Express), TypeScript, Prisma, and PostgreSQL.

## Features
- **Authentication**: Secure JWT-based admin login with role guards
- **Dashboard Analytics**: Visualize key metrics, revenue, and sales data utilizing Recharts
- **Product Management**: Full CRUD capability with searching, robust modals, and backend pagination
- **Order Management**: Adjust order state flow (Pending -> Shipped -> Delivered) and utilize native CSV export functionality
- **Modern UI Patterns**: Styled precisely with tailored Tailwind CSS and an immediate Dark Mode toggle

## Tech Stack
### Frontend
- React (Vite) / TypeScript
- Tailwind CSS
- React Router DOM
- Axios / Lucide React / Recharts

### Backend
- Node.js (Express) / TypeScript
- Prisma ORM
- PostgreSQL
- JWT & bcrypt

## Getting Started

### Prerequisites
- Node.js v16+
- PostgreSQL server running locally or accessible remotely

### 1. Backend Service
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables via the existing `.env` file. Validate `DATABASE_URL` matches your local DBMS.
   ```bash
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce_admin?schema=public"
   ```
4. Push Prisma Schema to database (Creates tables):
   ```bash
   npx prisma db push
   ```
5. Start backend development server (via nodemon or explicitly running ts-node):
   ```bash
   npx ts-node src/index.ts
   ```

### 2. Frontend Client
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Demo Setup
A seeder route is provided to generate an initial admin state. Trigger the seeder:
```bash
curl -X POST http://localhost:5000/api/auth/seed
```
You can now access the platform using:
- **Email:** `admin@ecommerce.com`
- **Password:** `admin123`
