# MakerHub

MakerHub is a production-ready MERN stack engineering marketplace for components, kits, learning resources, 3D printing services, and custom engineering support.

![ElectroProject Banner](https://i.kek.sh/oKTygZv63j0.png)

## Structure

- frontend/: React 18 + Vite + Tailwind app
- backend/: Express + MongoDB + JWT API
- shared/: reusable constants and types

## Getting started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Highlights

- Modern responsive storefront
- Reusable components and layouts
- Admin-ready architecture
- Authentication and API foundation
- Learning, blog, project, community, and contact modules
- Production-friendly structure with security, validation, docs, and seed tooling

## Enterprise backend capabilities

- Security: Helmet, rate limiting, CORS, JWT, refresh tokens, input validation, centralized errors
- Content: learning courses, blog posts, projects, community questions/showcases, contact/newsletter flows
- Admin: analytics, role management, permissions, logs, settings, media management
- Operations: compression, logging, API versioning hooks, cache-service ready, cron hooks, Docker-ready structure

## Run the backend

```bash
cd backend
npm install
cp .env.example .env
node src/server.js
```

## Seed the database

```bash
cd backend
node src/seed.js
```
