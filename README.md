# SyntecxHub Contact Manager

A full-stack MERN Contact Management application with user authentication and user-specific contact storage.

## Features

- JWT-based authentication (signup/login)
- Secure password hashing with bcrypt
- Protected backend routes with auth middleware
- User-specific contact management
- Full contact CRUD (create, read, update, delete)
- Search and pagination for contacts
- Form validation and API error handling
- Toast notifications for success/error feedback
- Dark mode toggle
- Mobile responsive UI

## Tech Stack

### Frontend

- React (Vite)
- React Router DOM
- Axios
- Tailwind CSS
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT
- bcrypt
- dotenv

## Project Structure

- backend: Express API, MongoDB models, auth, and contact routes
- frontend: React app with protected pages and contact UI

## Run Locally

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd Syntecxhub_ContactManager

cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure backend environment

Create or update `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/contact_manager
JWT_SECRET=replace_with_a_secure_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 3. Start backend

```bash
cd backend
npm run dev
```

Backend runs on: `http://localhost:5000`

### 4. Start frontend

In a second terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on: `http://localhost:5173`

## API Endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Contacts (Protected)

- `POST /api/contacts`
- `GET /api/contacts`
- `GET /api/contacts/:id`
- `PUT /api/contacts/:id`
- `DELETE /api/contacts/:id`

## Notes

- Make sure MongoDB is running before starting backend.
- The frontend sends JWT in `Authorization: Bearer <token>` header via Axios interceptor.
- Contact access is scoped to authenticated user only.
