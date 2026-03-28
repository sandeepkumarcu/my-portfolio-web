# Sandeep Kumar — Portfolio

Full-stack personal portfolio built with **React JS** (frontend) and **Node.js + Express** (backend).

---

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React JS, Tailwind CSS, Framer Motion   |
| Backend  | Node.js, Express.js                     |
| Database | MongoDB                                 |
| Email    | Nodemailer (Outlook/Hotmail SMTP)       |

---

## Project Structure

```
portfolio/
├── frontend/              # React JS frontend
│   ├── src/
│   │   ├── components/    # All page sections (Hero, About, Skills, etc.)
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.css
│   ├── public/
│   │   └── Sandeep_Kumar_Resume.pdf
│   ├── .env
│   └── package.json
│
└── backend-nodejs/        # Node.js + Express backend
    ├── server.js
    ├── package.json
    └── .env.example
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend-nodejs

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env — add your SMTP_USER and SMTP_PASSWORD for live email

# Start server
npm start          # production
npm run dev        # development (nodemon auto-reload)
```

Backend runs at: `http://localhost:8001`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
yarn install

# Configure environment
# Edit frontend/.env:
# REACT_APP_BACKEND_URL=http://localhost:8001

# Start dev server
yarn start
```

Frontend runs at: `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint       | Description              |
|--------|----------------|--------------------------|
| GET    | /api/          | Health check             |
| GET    | /api/status    | Get all status checks    |
| POST   | /api/status    | Create a status check    |
| POST   | /api/contact   | Send contact form email  |

### Contact Form API Example

```bash
curl -X POST http://localhost:8001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","message":"Hello Sandeep!"}'
```

---

## Email Setup (Contact Form)

Messages from the contact form are sent to `sandeepkumarcu@hotmail.com` via Nodemailer.

1. Open `backend-nodejs/.env`
2. Set your credentials:
   ```
   SMTP_USER=sandeepkumarcu@hotmail.com
   SMTP_PASSWORD=your_outlook_app_password
   ```
3. Restart the backend: `npm start`

> If credentials are not set, messages are logged to the console and a success response is still returned (graceful fallback).

---

## Deployment

### Frontend — Vercel / Netlify
```bash
cd frontend && yarn build
# Upload the build/ folder
# Set REACT_APP_BACKEND_URL to your deployed backend URL
```

### Backend — Railway / Render / VPS
```bash
cd backend-nodejs && npm start
# Set PORT and all .env variables in your hosting platform dashboard
```

---

## Contact

**Sandeep Kumar** — Software Engineer  
Email: sandeepkumarcu@hotmail.com  
Phone: +91 7260828734  
Location: Hyderabad, Telangana, India
