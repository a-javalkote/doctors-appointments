# 🩺 Doctor Appointment Booking System

A RESTful API built with **NestJS** and **PostgreSQL** that allows users to manage doctors, book appointments, and check available time slots. Includes secure authentication and comprehensive API documentation with Swagger.

---

## 📋 Features

- 👨‍⚕️ Doctor management (create, list, update, delete)
- 📆 Appointment booking with slot availability checks
- 🔐 Authentication via email and password
- 🛡️ Password hashing using bcrypt
- 📄 Swagger API documentation

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/doctor-appointment-api.git
cd doctor-appointment-api
```

### 2. Install Dependencies

```bash
npm install
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=admin
DB_NAME=doctors-appointments
```

> ✅ Make sure PostgreSQL is running and the database `doctors-appointments` exists.

---

## ▶️ Run the Application

```bash
npm run start:dev
```

The app will start at:

```
http://localhost:3000
```

---

## 🌱 Seed Initial Doctor Data

To populate the database with sample doctors, run:

```bash
npx ts-node src/seed/doctors.seed.ts
```

This will insert a few doctors into the database with hashed passwords.

---

## 🔐 Authentication

**Login Endpoint:**

```http
POST /auth/login
```

**Request Body:**

```json
{
  "email": "sharma@example.com",
  "password": "secure123"
}
```

**Response:**

```json
{
  "access_token": "your-jwt-token"
}
```

> Use this token in the `Authorization` header as:
> ```
> Bearer your-jwt-token
> ```

---

## 🧪 API Documentation

📘 Swagger is available at:

[http://localhost:3000/api-doc](http://localhost:3000/api-doc)

> You can test all endpoints directly from this interface.

---

## 📦 Key Endpoints

| Method | Endpoint                                      | Description                             |
|--------|-----------------------------------------------|-----------------------------------------|
| POST   | `/auth/login`                                 | Login and receive JWT token             |
| GET    | `/doctors`                                    | Get all doctors                         |
| POST   | `/doctors`                                    | Create a doctor                         |
| GET    | `/appointments`                               | Get all appointments                    |
| POST   | `/appointments`                               | Book a new appointment                  |
| GET    | `/appointments/available-slots`               | Get available time slots by doctor/date |

---

## 🧹 Developer Tips

If you want to reset all doctors before re-seeding, add this to your seed script:

```ts
await doctorService.clearAll(); // You need to create this method in DoctorService
```

---

## 🛠 Tech Stack

- **NestJS**
- **PostgreSQL + TypeORM**
- **Swagger**
- **JWT Authentication**
- **Bcrypt for hashing**

---

## 🧾 License

This project is licensed under the MIT License.

---

> Built with ❤️ using NestJS
