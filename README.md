# TaskFlow - Full Stack MERN Application

TaskFlow is a responsive, fully-featured task management application built on the MERN stack (MongoDB, Express.js, React, Node.js). 

## 🌐 Live Demo
- **Frontend (Vercel):** [Insert Live URL Here]
- **Backend API (Render/Railway):** [Insert API URL Here]

## 🛠 Tech Stack
### Frontend
- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **State Management:** React Context API
- **HTTP Client:** Axios (with Interceptors)
- **Routing:** React Router DOM
- **Notifications:** React Hot Toast
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens) & bcryptjs

## ⚙️ Local Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup
1. Open a terminal and navigate to the root directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/taskmanager  # Or your MongoDB Atlas URI
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRES_IN=7d
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory and add the following:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

## 🚀 Deployment Guidelines

### Deploying the Backend (Render / Railway)
1. Push your code to GitHub.
2. Link your GitHub repository to Render or Railway.
3. Set the build command to `npm install` and start command to `npm start` (or `node server.js`).
4. **Crucial Step:** Add your Environment Variables in the service dashboard settings:
   - `MONGO_URI`: Your MongoDB Atlas production URI.
   - `JWT_SECRET`: A secure, randomly generated string.

### Deploying the Frontend (Vercel)
1. Link your GitHub repository to Vercel.
2. Vercel will automatically detect the Vite framework.
3. **Crucial Step:** Add the following Environment Variable in Vercel settings before deploying:
   - `VITE_API_BASE_URL`: The live URL of your deployed backend (e.g., `https://my-backend.onrender.com/api`).
4. Deploy!
