# ApexMotors — Backend REST API

Node.js + Express + MongoDB backend for the ApexMotors luxury automotive marketplace.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and supply your MongoDB URI and a strong `JWT_SECRET`:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/apexmotors
   JWT_SECRET=your_secure_random_secret_here
   JWT_EXPIRES_IN=7d
   CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
   ```

3. **Seed catalog data (optional — also auto-seeds on server start if empty):**
   ```bash
   npm run seed
   ```

4. **Run server:**
   ```bash
   npm run dev     # development with auto-reload
   npm start       # production
   ```

5. **Run automated API tests (uses in-memory MongoDB):**
   ```bash
   npm test
   ```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | Public | Health & MongoDB status |
| `POST` | `/api/auth/register` | Public | Register user & return JWT |
| `POST` | `/api/auth/login` | Public | Login & return JWT |
| `GET` | `/api/auth/me` | Bearer | Get current user profile |
| `PUT` | `/api/auth/me` | Bearer | Update user profile |
| `GET` | `/api/tasks` | Bearer | List user tasks (filterable) |
| `POST` | `/api/tasks` | Bearer | Create a task |
| `GET` | `/api/tasks/:id` | Bearer | Get task by ID |
| `PATCH` / `PUT` | `/api/tasks/:id` | Bearer | Update task |
| `DELETE` | `/api/tasks/:id` | Bearer | Delete task |
| `GET` | `/api/catalog` | Public | List & filter catalog items |
| `GET` | `/api/catalog/:idOrSlug` | Public | Get catalog item detail |
| `GET` | `/api/store` | Bearer | Get user cart, wishlist, compare |
| `PUT` | `/api/store/cart` | Bearer | Persist user cart |
| `POST` | `/api/store/wishlist/toggle` | Bearer | Toggle wishlist item |
| `PUT` | `/api/store/compare` | Bearer | Persist compare list |
| `POST` | `/api/orders` | Optional | Submit checkout order |
| `GET` | `/api/orders` | Bearer | List user's orders |
