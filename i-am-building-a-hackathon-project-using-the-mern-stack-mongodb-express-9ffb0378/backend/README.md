# Backend - Skill Exchange Platform

## Setup

1. Make sure MongoDB is running locally on `mongodb://localhost:27017`
2. Copy `.env.example` to `.env`
3. Install dependencies: `npm install`
4. Start server: `npm run dev`

## Folder Structure

```
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── skillController.js
│   ├── matchController.js
│   ├── requestController.js
│   ├── sessionController.js
│   ├── reviewController.js
│   └── chatController.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── models/
│   ├── User.js
│   ├── Skill.js
│   ├── ExchangeRequest.js
│   ├── Session.js
│   ├── Review.js
│   └── Message.js
├── routes/
│   ├── authRoutes.js
│   ├── skillRoutes.js
│   ├── matchRoutes.js
│   ├── requestRoutes.js
│   ├── sessionRoutes.js
│   ├── reviewRoutes.js
│   └── chatRoutes.js
├── .env.example
├── package.json
└── server.js
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| PUT | /api/auth/profile | Update profile |
| GET | /api/skills | Get all skills |
| POST | /api/skills | Add skill |
| DELETE | /api/skills/:id | Delete skill |
| GET | /api/matches | Get matched users |
| POST | /api/requests | Send exchange request |
| GET | /api/requests | Get user requests |
| PUT | /api/requests/:id | Accept/reject request |
| POST | /api/sessions | Create session |
| GET | /api/sessions | Get user sessions |
| POST | /api/reviews | Add review |
| GET | /api/reviews/:userId | Get user reviews |
| GET | /api/chat/:requestId | Get chat messages |
| POST | /api/chat | Send message |
