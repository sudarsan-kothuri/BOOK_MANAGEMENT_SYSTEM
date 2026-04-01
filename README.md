# 📚 MERN Stack Book Management System

## 🚀 Project Overview

The **Book Management System** is a full-stack web application that allows users to manage books with secure authentication.

This project is built using:

* **MongoDB** → Database
* **Express.js** → Backend framework
* **Node.js** → Runtime environment
* **HTML, CSS, JavaScript** → Frontend

The system implements **JWT Authentication** and **CRUD operations** (Create, Read, Update, Delete) for books.

---

## 🎯 Features

### 🔐 Authentication

* User Registration
* User Login
* JWT Token-based Authentication
* Protected Routes

### 📚 Book Management

* Add Book
* View Books
* Update Book
* Delete Book

---

## 🧱 Project Structure

```
book-management-system/
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
└── client/
    ├── login.html
    ├── register.html
    ├── dashboard.html
    ├── style.css
    └── script.js
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/book-management-system.git
cd book-management-system
```

---

### 2️⃣ Backend Setup

Go to server folder:

```
cd server
```

Install dependencies:

```
npm install
```

Create `.env` file:

```
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=mysupersecretkey
PORT=8800
```

Run backend:

```
node server.js
```

---

### 3️⃣ Frontend Setup

Go to client folder:

```
cd client
```

Open:

```
login.html
```

OR run using local server:

```
npx serve
```

---

## 🔗 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register user |
| POST   | /api/auth/login    | Login user    |

---

### 📚 Book Routes (Protected)

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| POST   | /api/books     | Add book      |
| GET    | /api/books     | Get all books |
| PUT    | /api/books/:id | Update book   |
| DELETE | /api/books/:id | Delete book   |

---

## 🔐 Authentication Flow

1. User logs in
2. Backend generates JWT token
3. Token is stored in localStorage
4. Token is sent in headers:

```
Authorization: Bearer <token>
```

5. Backend verifies token before allowing access

---

## 🗄️ Database Schema

### Users Collection

* name
* email
* password (hashed)

### Books Collection

* title
* author
* year
* createdBy

---

## 🧪 Testing

APIs can be tested using **Postman**:

* Register → Create user
* Login → Get token
* Add Book → Use token
* View/Delete/Update → Use token

---

## 🎓 Key Learnings

* REST API development
* JWT Authentication
* MongoDB integration
* Full-stack development
* Debugging real-world errors
* Frontend-backend communication

---

## 🚀 Future Enhancements

* Role-based access (Admin/User)
* UI improvements
* Search & filter books
* Pagination
* Deployment (Vercel + Render)

---

## 🏁 Conclusion

This project demonstrates a **complete full-stack application** with secure authentication and CRUD functionality. It follows modern web development practices and is ready for further enhancements and deployment.

---

## 👨‍💻 Author

**Sudarsan Kothuri**

---

