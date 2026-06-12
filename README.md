# Folio – AI Portfolio Builder

Folio is a modern full-stack portfolio builder that helps students, developers, freelancers, and professionals create and manage professional portfolio websites with ease. The platform provides an intuitive interface for adding personal information, skills, education, experience, and projects while generating a responsive portfolio layout.

## Features

* User Authentication (JWT)
* Portfolio Creation and Management
* Skills Management
* Education Management
* Experience Management
* Project Showcase
* Responsive Design
* Modern UI/UX
* GitHub API Integration (Planned)
* AI-Powered Content Generation (Future Scope)

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JWT (JSON Web Token)
* bcrypt

## Project Structure

```bash
folio/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/folio.git
cd folio
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

## Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Portfolio

```http
GET    /api/portfolio
POST   /api/portfolio
PUT    /api/portfolio/:id
DELETE /api/portfolio/:id
```

### Projects

```http
GET    /api/projects
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
```

## Deployment

Frontend can be deployed using:

* Vercel
* Netlify

Backend can be deployed using:

* Render
* Railway
* VPS Hosting

## Current Status

The frontend application has been successfully deployed and tested. The complete application is fully functional in the local development environment using MongoDB Compass.

Backend deployment is currently pending due to MongoDB Atlas connectivity issues, which are being resolved.

## Future Enhancements

* GitHub Profile Import
* GitHub Repository Integration
* AI Portfolio Generation
* Resume-to-Portfolio Conversion
* One-Click Vercel Deployment
* Custom Domain Support
* Portfolio Analytics Dashboard
* Multiple Portfolio Themes

## Learning Outcomes

This project was developed during my internship at XYZON Innovations and helped strengthen my skills in:

* Full Stack Web Development
* React.js
* Node.js & Express.js
* MongoDB
* REST API Development
* Authentication & Security
* Responsive UI Design

## Author

**Santosh Semwal**

B.Tech – Computer Science & Engineering (Data Science)

Intern at XYZON Innovations
