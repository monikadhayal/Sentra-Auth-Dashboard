# 🟦 Sentra Mocked Auth Dashboard
Live Project Link: https://sentra-auth-dashboard.vercel.app

## Project Overview

This is a **frontend React project** that simulates a real-world application interacting with APIs and handling authentication-like flows.  
It uses **mocked login logic** and demonstrates **route protection**, **API integration**, **error handling**, and **user-friendly notifications**.

The dashboard fetches user data from a **public API** (`JSONPlaceholder`) and is protected behind a **login page**.  

---

## 🎯 Business Objective

- Simulate a **frontend application** interacting with APIs.  
- Implement **authentication flow** (mocked).  
- Implement **protected routes**, **API fetch**, **error handling**, **loading states**, and **logout**.  
- Maintain **clean, reusable components** and **predictable state flow**.  

---

## 🛠️ Tech Stack & Tools

| Tool / Library | Purpose |
|---------------|---------|
| React + Vite | Frontend framework + fast dev environment |
| Tailwind CSS | Styling framework for responsive UI |
| React Router DOM | Routing & protected routes |
| Axios | API requests |
| react-hot-toast | Toast notifications for success/error messages |
| LocalStorage | Mocked token storage for login |
| JSONPlaceholder | Public API for fetching user data |

---

## 📁 Folder Structure
```
src/
 ├─ components/         # Reusable UI components (e.g., Buttons, Loader)
 ├─ pages/
 │   ├─ Login.jsx       # Login page with mocked credentials
 │   └─ Dashboard.jsx   # Protected dashboard page fetching API data
 ├─ routes/
 │   └─ ProtectedRoute.jsx  # Route protection logic
 ├─ services/
 │   ├─ api.js          # Axios instance for API requests
 │   └─ auth.js         # Authentication helpers (login, logout, token expiry)
 ├─ App.jsx             # Routes & main app layout
 └─ main.jsx            # App entry point (BrowserRouter + Toaster)
```

---

## ⚡ Features

### 1️⃣ Login (Mocked)
- Users can log in with **demo credentials**:  
```
  Email: admin
  Password: admin
```
- Stores a **dummy token in localStorage** with **1-hour expiry**.
- Error message displayed for invalid credentials.

### 2️⃣ Protected Dashboard
- Dashboard fetches data from:
```
  https://jsonplaceholder.typicode.com/users/1
```
- Displays **Name, Username, Email, City, Company**.
- Shows **loader** while fetching.
- Handles **API errors** gracefully with **retry option**.

### 3️⃣ Route Protection
- Users cannot access `/dashboard` without a valid token.
- Expired or missing tokens redirect users to `/login`.

### 4️⃣ Logout
- Clears token from localStorage.
- Redirects user back to login.
- Displays a **success toast**.

### 5️⃣ Notifications
- Uses **react-hot-toast** for success/error notifications:
  - Logout success
  - API fetch errors

### 6️⃣ Bonus Features
- Token **expiry handling** (1 hour).
- Centralized **Axios instance**.
- Predictable **async flow**.

---

## 🚀 Installation

1. Clone the repository:
```bash
   git clone <repo-url>
   cd auth-dashboard
```

2. Install dependencies:
```bash
   npm install
```

3. Run development server:
```bash
   npm run dev
```

4. Open in browser:
```
   http://localhost:5173
```

---

## 📝 Usage

1. Go to `/` (Login page)
2. Enter demo credentials: `admin` / `admin`
3. Click **Login**
4. You are redirected to **Dashboard**
   - Loading spinner while API fetch occurs
   - Retry button if API fails
5. Click **Logout** to exit

---

## 🔧 How Features Are Implemented

| BRD Requirement | Implementation |
|----------------|----------------|
| Mocked Login | Hardcoded credentials (admin/admin) + store dummy token in localStorage |
| Protected Dashboard | `ProtectedRoute.jsx` checks token and expiry |
| API Integration | Axios instance (`api.js`) fetches user data from JSONPlaceholder |
| Loading State | `loading` state in Dashboard |
| Error Handling | `error` state in Dashboard with retry button |
| Logout | `logout()` clears token, redirect, toast notification |
| Route Protection | Dashboard wrapped in `ProtectedRoute` |
| Bonus Features | Token expiry, centralized Axios, react-hot-toast notifications |

---

