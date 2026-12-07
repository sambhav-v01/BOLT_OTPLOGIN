# OTP Based User Login & Checkout

A full-stack web application that enables OTP-based user registration, automatic user recognition, and a simplified checkout experience with guest checkout support.

## Features

- User registration with email, first name, and last name.
- Securely generated 6-digit OTP using Java `SecureRandom`.
- Background email recognition with debounced API requests.
- OTP verification for registered users.
- Guest checkout without login.
- Checkout order storage in the database.
- Responsive UI with dark mode support.
- Centralized backend exception handling.

## Tech Stack

- **Frontend:** React.js, Vite, JavaScript, CSS
- **Backend:** Java 17, Spring Boot, Spring Data JPA
- **Database:** MySQL
- **Tools:** Maven, Git, Postman

## Architecture

```text
React.js Frontend
       |
   REST APIs
       |
Spring Boot Backend
       |
Controller → Service → Repository
       |
     MySQL
```

## Project Structure

```text
Bolt_OTPLOGIN/
├── otp-login-frontend/
│   └── otp-login-frontend/
├── otp-login-backend/
│   └── otp-login-backend/
├── .gitignore
└── README.md
```

## Getting Started

**Prerequisites:** Java 17+, Maven, Node.js, npm, and MySQL.

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/Bolt_OTPLOGIN.git
cd Bolt_OTPLOGIN
```

### 2. Database Setup

Create a MySQL database and execute the provided schema:

```sql
CREATE DATABASE otp_login;
```

### 3. Run Backend

```bash
cd otp-login-backend/otp-login-backend
mvn spring-boot:run
```

Backend: `http://localhost:8080`

### 4. Run Frontend

```bash
cd otp-login-frontend/otp-login-frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8080
```

Start the application:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register user |
| GET | `/api/users/recognize` | Recognize user |
| POST | `/api/auth/verify-code` | Verify OTP |
| POST | `/api/checkout` | Submit checkout |

## Security Notes

- Keep database credentials and API secrets in environment variables.
- Never commit sensitive configuration files.
- Current implementation uses in-memory login state and does not include JWT or server-side sessions.

