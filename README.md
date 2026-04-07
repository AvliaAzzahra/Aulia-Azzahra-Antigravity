# AntiGravity

AntiGravity adalah proyek Web Application menggunakan arsitektur **Decoupled Laravel API + Vue.js SPA**.
Project ini dibuat sebagai skeleton untuk pengembangan aplikasi modern berbasis REST API.

---

## 🚀 Tech Stack

### Backend

* Laravel
* Laravel Sanctum (Authentication)
* PostgreSQL
* REST API

### Frontend

* Vue 3
* Vite
* Vue Router
* Axios

### DevOps

* Docker
* Docker Compose
* CI/CD (GitHub Actions)

---

## 📁 Project Structure

```
antigravity/
│
├── backend/        # Laravel API
├── frontend/       # Vue.js SPA
└── docker-compose.yml
```

---

## ⚙️ Installation

### Clone Repository

```
git clone https://github.com/AvilaAzzahra/Aulia-Azzahra-Antigravity.git
cd Aulia-Azzahra-Antigravity
```

---

### Backend Setup

```
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend berjalan di:

```
http://localhost:8000
```

---

### Frontend Setup

```
cd frontend
npm install
npm run dev
```

Frontend berjalan di:

```
http://localhost:5173
```

---

## 🔐 Authentication

Project menggunakan:

* Laravel Sanctum
* Token-based authentication
* SPA authentication

---

## 🎯 Features

* Decoupled Architecture
* REST API Laravel
* Vue SPA
* Login System
* Docker Ready
* CI/CD Ready

---

## 📌 Status

🚧 Under Development

---

## 👩‍💻 Author

Aulia Azzahra
GitHub: https://github.com/AvilaAzzahra

---
