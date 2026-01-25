# Portfolio - React + Tailwind CSS + PostgreSQL

This is a full-stack portfolio application built with React, Tailwind CSS, and PostgreSQL.

## Project Structure

```
portfolio/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
├── server/          # Express backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
└── README.md
```

## Features

- ✅ React 18 with Vite
- ✅ Tailwind CSS for styling
- ✅ Dark/Light theme toggle
- ✅ Typing effect animation
- ✅ GitHub API integration
- ✅ PostgreSQL database
- ✅ Express REST API
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Protfolio_isma
   ```

2. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../server
   npm install
   ```

4. **Set up PostgreSQL database**
   - Create a new database called `portfolio_db`
   - Run the schema SQL file:
     ```bash
     psql -U postgres -d portfolio_db -f models/schema.sql
     ```

5. **Configure environment variables**
   
   **Frontend** (`client/.env`):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   
   **Backend** (`server/.env`):
   ```env
   PORT=5000
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=portfolio_db
   DB_PASSWORD=your_password
   DB_PORT=5432
   CORS_ORIGIN=http://localhost:5173
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   Server will run on `http://localhost:5000`

2. **Start the frontend (in a new terminal)**
   ```bash
   cd client
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all professional projects |
| GET | `/api/projects/:id` | Get single project |
| GET | `/api/education` | Get all education records |
| GET | `/api/content` | Get all content/documents |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/health` | Health check |

## Deployment

### Frontend (Netlify/Vercel)
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL`

### Backend (Railway/Render)
- Start command: `npm start`
- Environment variables: See `.env.example`

## Technologies Used

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Hot Toast
- Axios

**Backend:**
- Node.js
- Express
- PostgreSQL
- pg (node-postgres)
- CORS
- Express Validator

## License

MIT

## Author

Mst Isma Khatun - Senior SQA Engineer & Application Support Engineer