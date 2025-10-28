# Role Auth Server

A **Node.js + Express + TypeScript** based authentication server with role-based access control.  
This project implements user authentication, JWT token management, and role-based authorization.  

---

## 🛠 Technologies Used

- **Node.js** – JavaScript runtime  
- **Express.js** – Web framework for building APIs  
- **TypeScript** – Type-safe JavaScript  
- **MongoDB & Mongoose** – Database & ODM  
- **bcryptjs** – Password hashing  
- **jsonwebtoken** – JWT token generation and verification  
- **cookie-parser** – Handle cookies  
- **cors** – Cross-Origin Resource Sharing  
- **dotenv** – Environment variable management  
- **zod** – Input validation  

---

## 📦 Dev Tools

- **ts-node-dev** – Run TypeScript files directly with auto-reload  
- **nodemon** – Monitor changes and restart server automatically  
- **@types/** packages – Type definitions for TypeScript  
- **typescript** – TypeScript compiler  

---

## ⚡ Features

- User Registration & Login  
- Role-based authentication (user, admin, seller, etc.)  
- JWT Access Token generation  
- Password hashing with bcryptjs  
- Protected routes with token verification  
- Environment configuration with `.env`  
- Request logging with Morgan  
- Input validation with Zod  

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd role-auth-server

📌 API Endpoints

POST /api/auth/register – Register new user

POST /api/auth/login – Login and get access token

PUT /api/auth/profile – Update user profile (protected)

POST /api/auth/forgot-password – Request password reset

POST /api/auth/reset-password – Reset password with token

⚙️ Notes

Ensure MongoDB is running and accessible.

Use Postman or any API client to test endpoints.

JWT tokens are required for protected routes.

Passwords are hashed using bcryptjs before saving.

🔑 License