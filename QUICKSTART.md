# Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Install PostgreSQL
If you don't have PostgreSQL installed:
- Download from: https://www.postgresql.org/download/windows/
- During installation, remember your password for the `postgres` user
- Default port: 5432

### Step 2: Create Database
Open PostgreSQL (pgAdmin or command line):

```sql
CREATE DATABASE portfolio_db;
```

Or via command line:
```bash
createdb -U postgres portfolio_db
```

### Step 3: Run Database Schema
```bash
cd server
psql -U postgres -d portfolio_db -f models/schema.sql
```

Or import via pgAdmin:
- Connect to `portfolio_db`
- Execute `server/models/schema.sql`

### Step 4: Configure Backend
Edit `server/.env` and update your PostgreSQL password:
```env
DB_PASSWORD=your_actual_password
```

### Step 5: Start Both Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Should see: `🚀 Server running on http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Should see: `Local: http://localhost:5173/`

### Step 6: Open Browser
Navigate to: http://localhost:5173

---

## 🧪 Testing Checklist

- [ ] Frontend loads at http://localhost:5173
- [ ] Dark mode toggle works
- [ ] Typing effect animates
- [ ] GitHub projects load
- [ ] All sections scroll smoothly
- [ ] Backend responds at http://localhost:5000/api/health
- [ ] Can fetch professional projects from API
- [ ] Can submit contact form

---

## 🐛 Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify database `portfolio_db` exists
- Confirm password in `server/.env` is correct
- Check if port 5000 is available

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check `client/.env` has correct API URL
- Verify CORS settings in `server/server.js`

### Database connection error
- Test connection: `psql -U postgres -d portfolio_db`
- Check credentials in `server/.env`
- Ensure PostgreSQL service is running

---

## 📝 Optional: Connect Frontend to Database

Currently, Professional Projects and Education use static data. To use the database:

**Update ProfessionalProjects.jsx:**
```jsx
import { useState, useEffect } from 'react';
import { projectsAPI } from '../utils/api';

const ProfessionalProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsAPI.getAll()
      .then(res => setProjects(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // ... rest of component
};
```

---

## 🎯 What's Next?

1. **Test the application** with the checklist above
2. **Customize content** in the database
3. **Deploy** to production (see README.md for deployment instructions)
4. **Add admin panel** (optional) for managing content
5. **Implement email service** for contact form (e.g., SendGrid, Nodemailer)

---

## 📚 Documentation

- Full documentation: [README.md](file:///c:/Apps/Git/Protfolio_isma/README.md)
- Implementation details: Check the walkthrough artifact
- Database schema: [server/models/schema.sql](file:///c:/Apps/Git/Protfolio_isma/server/models/schema.sql)
