# Full-Stack Backend Internship Assignment

A complete full-stack project with FastAPI + PostgreSQL backend and React frontend.

## Tech Stack

- Backend: FastAPI, SQLAlchemy, PostgreSQL
- Auth: JWT access + refresh tokens, bcrypt password hashing
- Frontend: React (Vite), Axios, React Router
- Testing: pytest + FastAPI TestClient
- API Docs: Swagger UI (FastAPI built-in)
- Bonus: Docker Compose setup

## Project Structure

```text
backend/
  app/
    main.py
    routes/
      auth.py
      tasks.py
      health.py
    models/
      user.py
      task.py
    schemas/
      user.py
      token.py
      task.py
    services/
      security.py
      external_client.py
    core/
      config.py
      deps.py
      logging.py
    db/
      base.py
      session.py
      init_db.py
  tests/
    conftest.py
    test_auth.py
    test_tasks.py
  requirements.txt
  .env.example
frontend/
  src/
    pages/
      RegisterPage.jsx
      LoginPage.jsx
      DashboardPage.jsx
    components/
      TaskForm.jsx
      TaskList.jsx
    services/
      api.js
    App.jsx
    main.jsx
    styles.css
  package.json
  .env.example
postman/
  TaskManager.postman_collection.json
docker-compose.yml
README.md
```

## Features Implemented

1. Authentication System
- User registration with bcrypt password hashing
- Login with JWT access + refresh tokens
- Refresh endpoint for rotating tokens
- Role-based access: `user`, `admin`
- Route protection via dependency (`get_current_user`)

2. Task CRUD with RBAC
- Create Task
- Get All Tasks
- Get Task by ID
- Update Task
- Delete Task (admin only)
- Users can only read/update their own tasks

3. API Best Practices
- API versioning under `/api/v1`
- Pydantic request/response schemas
- Input validation and basic sanitization
- Proper status codes and error responses
- Global exception handlers

4. Reliability
- Structured JSON logging
- External API health check with timeout + retry logic
  - Endpoint: `/api/v1/health/external`

5. Testing
- `test_auth.py`: register, login, refresh, duplicate registration
- `test_tasks.py`: user CRUD behavior, admin delete, ownership checks

6. Frontend
- Register page
- Login page
- Dashboard page
- JWT storage in localStorage
- Automatic access token refresh with Axios interceptor
- Task create/view/update/delete with success/error feedback

7. Documentation
- Swagger UI: `http://localhost:8000/docs`
- Postman collection: `postman/TaskManager.postman_collection.json`

## Database Tables

### users
- id (int, PK)
- email (string, unique)
- hashed_password (string)
- role (string: user/admin)
- created_at (datetime)

### tasks
- id (int, PK)
- title (string)
- description (text)
- owner_id (FK -> users.id)
- created_at (datetime)

## Environment Variables

Copy examples:

- `backend/.env.example` -> `backend/.env`
- `frontend/.env.example` -> `frontend/.env`

Backend env values:

- `DATABASE_URL`
- `JWT_SECRET_KEY`
- `JWT_ALGORITHM`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `REFRESH_TOKEN_EXPIRE_MINUTES`
- `FRONTEND_ORIGIN`
- `API_V1_PREFIX`
- `EXTERNAL_API_URL`

Frontend env values:

- `VITE_API_BASE`

## Run Locally (Without Docker)

### 1) Start PostgreSQL
Create DB named `taskdb` and ensure credentials match `DATABASE_URL`.

### 2) Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Backend URLs:
- API root: `http://localhost:8000/`
- Swagger: `http://localhost:8000/docs`

### 3) Run Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Frontend URL:
- `http://localhost:5173`

## Run Tests

```bash
cd backend
pytest -q
```

## Run with Docker (Bonus)

```bash
docker compose up --build
```

Services:
- Backend: `http://localhost:8000`
- Frontend (static): `http://localhost:4173`
- PostgreSQL: `localhost:5432`

## API Endpoints

Auth:
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`

Tasks:
- `POST /api/v1/tasks`
- `GET /api/v1/tasks`
- `GET /api/v1/tasks/{task_id}`
- `PUT /api/v1/tasks/{task_id}`
- `DELETE /api/v1/tasks/{task_id}` (admin only)

Reliability Demo:
- `GET /api/v1/health/external`

## Security Notes

- Passwords hashed using bcrypt
- JWT validation on protected routes
- Role checks for admin-only operations
- Basic sanitization for task/user input in Pydantic validators
- Never use default JWT secret in production
