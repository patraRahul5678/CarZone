<div align="center">

<img src="https://img.icons8.com/ios/100/ffffff/car.png" alt="CarZone" height="60"/>

# CarZone Rentals

### Uber-Inspired Full-Stack Car Rental Marketplace

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](#license)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://mongodb.com)
[![Backend on Render](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render&logoColor=white)](https://your-deployed-url.com)
[![Frontend on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)](https://your-deployed-url.com)

**[Live Demo →](https://carzone-frontend-coral.vercel.app/)**

</div>

---

## Overview

CarZone Rentals is a modern car rental marketplace inspired by Uber's clean and intuitive user experience. Users can browse and rent vehicles, while any registered user can earn by listing their own cars. Every submitted vehicle undergoes an **admin approval process** before becoming publicly available.

---

## Features

| Feature | Description |
|---|---|
| 🚘 Vehicle Rentals | Browse, search, filter, and book vehicles |
| 🚙 List Your Vehicle | Submit, manage, and track your own listings |
| 🔐 Approval Workflow | Admin reviews every listing before it goes live |
| 🛡️ Admin Dashboard | Full platform management — users, bookings, payments |
| 👤 Role-Based Access | User, Vehicle Owner, and Admin roles |
| 💳 Mock Payments | Simulated checkout with test credentials |
| 🌗 Theme Support | Dark/Light mode with persistent preferences |
| 📱 Responsive Design | Mobile-first, Uber-inspired UI |

---

## Tech Stack

**Frontend** — React 18, Vite, Tailwind CSS, React Router, TanStack Query, Framer Motion, React Hook Form

**Backend** — Node.js, Express.js, MongoDB + Mongoose, JWT, bcrypt

---

## Role-Based Access

| Role | Access |
|---|---|
| User | Browse and rent vehicles |
| Vehicle Owner | Manage submitted listings |
| Admin | Manage the entire platform |

> Users automatically gain vehicle management capabilities once they submit a listing.

---

## Vehicle Approval Workflow

```
User Registers / Login
        ↓
  Lists a Vehicle
        ↓
Status: Pending Approval
        ↓
  Admin Reviews Listing
      ↙            ↘
 Approved        Rejected
     ↓               ↓
Visible to      User Receives
Customers         Feedback
```

---

## Mock Payment Credentials

```
Card Number : 4242 4242 4242 4242
Expiry Date : 12/30
CVV         : 123
OTP         : 123456
```

> No real payments are processed. Transactions are simulated for demonstration purposes.

---

## Project Structure

```
carzone-rentals/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── createAdmin.js
│   ├── seedCars.js
│   └── package.json
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── hooks/
│       ├── services/
│       ├── store/
│       ├── utils/
│       └── App.jsx
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas URI

### Installation

```bash
# Clone the repo
git clone https://github.com/patraRahul5678/carzone-rentals.git
cd carzone-rentals

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### Environment Variables

**Backend** — create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

**Frontend** — create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

> ⚠️ Never commit `.env` — it is listed in `.gitignore`

### Running Locally

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

App runs at `http://localhost:5173`

---

## Deployment

### Backend (Render)

1. Create a **Web Service** on [Render](https://render.com)
2. Connect your GitHub repository
3. Set environment variables in the Render dashboard:

```
MONGO_URI
JWT_SECRET
CLIENT_URL
NODE_ENV=production
```

4. Deploy — no `.env` file needed on Render

### Frontend (Vercel)

1. Import your repository on [Vercel](https://vercel.com)
2. Set the root directory to `frontend`
3. Add the following environment variable:

```
VITE_API_URL=your_render_backend_url
```

4. Deploy

---

## Future Enhancements

- Stripe / Razorpay Integration
- Google Maps Integration
- Driver Booking Services
- Reviews and Ratings
- Coupons and Discounts
- Email & Push Notifications
- AI-Based Vehicle Recommendations
- Fraud Detection System

---

## License

Distributed under the MIT License. See [LICENSE](./LICENSE) for details.

---

## Author

**Rahul Patra**

If this project helped you, consider giving it a ⭐
