# Frontend Architecture & Verification Walkthrough

## 1. System Architecture Overview

The Task Management application uses a modern, decoupled Client-Server architecture:
- **Client (React + Vite + Tailwind):** Acts as a Single Page Application (SPA). It maintains global authentication state using React Context (`AuthContext`) and makes asynchronous HTTP requests using a centralized `axios` instance.
- **Server (Node.js + Express + MongoDB):** Exposes a secure REST API for task and user management.
- **Communication Layer:** The frontend communicates with the backend via an `axiosInstance` interceptor. This interceptor automatically attaches the user's JWT `Bearer` token to every outgoing request. If the backend responds with a `401 Unauthorized` (e.g., token expired), a response interceptor automatically clears the session from `localStorage` and redirects the user to the `/login` page to ensure maximum security.

## 2. State Management Design

The application utilizes a hybrid state management approach to keep data flow clean and performant:

- **Global State (`AuthContext`):** 
  Manages the user's session and authentication tokens globally. Properties like the current `user` object, the `token`, and boolean flags like `isAuthenticated` and `loading` are provided to the entire component tree. This allows components like `Navbar` and `ProtectedRoute` to react instantly to login/logout events without prop-drilling.

- **Local View State (`Tasks.jsx` & `Dashboard.jsx`):**
  Task data is deliberately kept local to the views that need it. 
  - `Tasks.jsx` fetches and maintains the `tasks` array. Search queries (`searchQuery`) and filter tab selection (`activeFilter`) are kept as local component state. Filtered arrays and tab counts are *derived dynamically* on every render from the base `tasks` array, guaranteeing that counts and views are always 100% in sync without complex `useEffect` synchronization.
  - `Dashboard.jsx` fetches its own independent copy of the tasks on mount to calculate high-level summaries.

## 3. Manual Testing Matrix

Below is a matrix of manual tests to verify the core systems:

| Step | Feature Tested | Action Required | Expected Outcome |
| :--- | :--- | :--- | :--- |
| 1 | **Protected Routes** | Navigate to `http://localhost:5173/dashboard` directly without logging in. | Redirects immediately to `/login` route. |
| 2 | **Registration Flow** | Submit the Register form with valid new credentials. | User is created in DB, JWT saved to `localStorage`, redirected to Dashboard. |
| 3 | **Compound Filtering** | Navigate to Tasks. Select the "Pending" tab, then type a search term in the search bar. | The list dynamically filters down to show only items matching *both* criteria. |
| 4 | **Task Mutations** | Click "Add Task", fill the form, and submit. Then Edit or Delete the new task. | The change updates the UI instantly without page reload, and persists on refresh. |
| 5 | **Token Expiry** | Manually delete your `token` from localStorage (via DevTools) and try to delete a task. | Interceptor catches 401, clears session, and redirects to Login screen. |

## 4. Environment Configuration Checklist

For seamless communication between the frontend and backend in a local workspace, ensure the following `.env` configurations are set:

**Backend (`/backend/.env`):**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager  # Or an Atlas URI
JWT_SECRET=your_super_secret_jwt_key
```

**Frontend (`/frontend/.env`):**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
*(Note: Because Vite prefixes environment variables, `VITE_API_BASE_URL` is explicitly required so the `axiosInstance` knows where to route requests).*
