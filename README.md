# SHIVI Facilitator - Backend API

A RESTful API built with Node.js, Express, and TypeScript for the SHIVI Facilitator platform.

## 🛠 Tech Stack

- **Runtime:** Node.js 20.x LTS
- **Framework:** Express 4.x
- **Language:** TypeScript 5.x

- ### Dependencies

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "helmet": "^7.1.0",
  "express-validator": "^7.0.1"
}
```

### Dev Dependencies

```json
{
  "typescript": "^5.3.3",
  "ts-node": "^10.9.2",
  "nodemon": "^3.0.2",
  "@types/node": "^20.10.0",
  "@types/express": "^4.17.21",
  "@types/cors": "^2.8.17"
}
```


## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher (20.x LTS recommended)
- npm 9.x or higher

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
```bash
cp .env.example .env
```

3. **Configure environment variables:**
Edit `.env` file with your settings

4. **Start development server:**
```bash
npm run dev
```

The server will start on `http://localhost:3000`

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── cors.config.ts          # CORS configuration
│   ├── controllers/
│   │   └── proposal.controller.ts  # Proposal business logic
│   ├── models/
│   │   └── proposal.model.ts       # Data models
│   ├── routes/
│   │   └── proposal.routes.ts      # API route definitions
│   ├── services/
│   │   └── email.service.ts        # Email service
│   ├── middleware/
│   │   └── error.middleware.ts     # Error handling
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   └── server.ts                   # Application entry point
├── dist/                           # Compiled JavaScript (generated)
├── .env                            # Environment variables (not in git)
├── .env.example                    # Environment template
├── .gitignore
├── package.json
├── tsconfig.json                   # TypeScript configuration
├── nodemon.json                    # Nodemon configuration
└── README.md
```

---

## 🔌 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Health Check

**GET** `/api/health`

Check if the server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-01-06T10:30:00.000Z"
}
```

---
## ⚙️ Environment Variables

Create a `.env` file in the root of the backend directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# CORS - Frontend URL
FRONTEND_URL=http://localhost:4200

# Database Configuration (Optional - Future Use)
# DATABASE_URL=mongodb://localhost:27017/shivi-facilitator
# DATABASE_USER=admin
# DATABASE_PASSWORD=password

# Email Configuration (Optional - Future Use)
# EMAIL_HOST=smtp.gmail.com
# EMAIL_PORT=587
# EMAIL_SECURE=false
# EMAIL_USER=your-email@gmail.com
# EMAIL_PASS=your-app-password
# EMAIL_FROM=noreply@shivifacilitator.com

# JWT Configuration (Optional - Future Use)
# JWT_SECRET=your-super-secret-key
# JWT_EXPIRES_IN=24h

# Rate Limiting (Optional - Future Use)
# RATE_LIMIT_WINDOW=15
# RATE_LIMIT_MAX_REQUESTS=100
```

### Environment Variables Explained

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port number | 3000 | No |
| `NODE_ENV` | Environment mode | development | No |
| `FRONTEND_URL` | Frontend application URL (for CORS) | http://localhost:4200 | Yes |

---

## 📜 Scripts

Available npm scripts:

```bash
# Development
npm run dev          # Start development server with hot reload

# Production
npm run build        # Compile TypeScript to JavaScript
npm start            # Run compiled production build

# Utilities
npm run clean        # Remove dist folder
```

## 🚢 Deployment

### Option 1: Traditional Server

1. **Build the application:**
```bash
npm run build
```

2. **Set production environment variables:**
```bash
export NODE_ENV=production
export PORT=3000
export FRONTEND_URL=https://your-frontend.com
```

3. **Start the server:**
```bash
npm start
```

---

### Option 2: Docker

**Dockerfile:**
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/server.js"]
```

**Build and run:**
```bash
docker build -t shivi-backend .
docker run -p 3000:3000 --env-file .env shivi-backend
```
## 📞 Support

For issues or questions:
- **GitHub Issues:** [Create an issue](https://github.com/yourusername/shivi-facilitator/issues)

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Authors

- **SHIVI Facilitator Team** - *Initial work*

---

**Last Updated:** January 2026
