## Quick orientation for AI coding agents

This repository is a small two-tier app: a Node/Express backend (MySQL) under `Backend/` and a React + Vite frontend under `frontend/`.

- Backend: Express server entry is `Backend/server.js` (listens on port 3001, CORS enabled). The DB pool is created in `Backend/core/Database.js` (mysql2, currently hard-coded credentials). Routes mount at `/students`, `/courses`, `/enrollments` and are implemented under `Backend/routes/` → controllers (`Backend/controllers/`) → services (`Backend/services/`) → repositories (`Backend/repositories/`).
- Frontend: Vite + React app lives in `frontend/`. Page components are in `frontend/src/` (example: `Course.jsx` calls `http://localhost:3001/courses`).

Key integration points and conventions
- HTTP API: backend endpoints are simple REST resources mounted exactly as the route filenames (e.g., `Backend/routes/courses.js` -> `/courses`). Frontend expects the API to be reachable at `http://localhost:3001`.
- Service/repository pattern: controllers call Service methods (e.g., `CoursesController.js` → `CourseService.js`), Services call Repositories which use `core/Database.js` for SQL queries. Error strings (e.g., `'Course not found'`) are used to decide HTTP status codes in controllers — treat these as control signals in tests and patches.
- Database: MySQL connection is pooled in `Backend/core/Database.js` and used directly by repositories. Credentials are currently hard-coded; prefer introducing environment variables if adding changes.
- Error handling: controllers use try/catch and return HTTP status codes and JSON error messages. Services may throw errors (used by controllers to map to 4xx/5xx).

How to run & test locally (concrete commands)
- Start backend (dev with auto-reload):
  - cd Backend
  - npm install (first time)
  - npm start   # runs `nodemon server.js` per package.json

- Start frontend dev server:
  - cd frontend
  - npm install
  - npm run dev   # starts Vite (hot reload)

- Notes on tests/linting:
  - Frontend lint: `npm run lint` from `frontend/` (uses ESLint).
  - Backend package.json appears to contain conflicting/duplicate `test` scripts; verify and prefer `jest` if tests are added.

Patterns & examples to reference in edits
- If you need to change an endpoint, update three places: route (`Backend/routes/*.js`), controller (`Backend/controllers/*Controller.js`) and service/repository (`Backend/services/*`, `Backend/repositories/*`). Example chain: `Backend/routes/courses.js` → `Backend/controllers/CoursesController.js` → `Backend/services/CourseService.js` → `Backend/repositories/CourseRepository.js`.
- SQL calls go through `Backend/core/Database.js` (call `query(sql, params)` which returns a promise).
- Frontend HTTP calls are plain axios requests to `http://localhost:3001/*` (see `frontend/src/Course.jsx`). Keep the absolute base URL in mind when changing ports; there is no central env-based baseUrl currently.

Safety and small-change guidance
- Prefer additive changes and small refactors: introduce environment variable support for DB and backend PORT before replacing hard-coded values. Example: add `process.env.DB_USER || 'root'` to `core/Database.js` and update README/README scripts accordingly.
- Avoid broad structural moves in a single PR; the codebase is small and tightly coupled by the controller→service→repository convention.

Files worth inspecting first
- `Backend/server.js` — entrypoint, route mounts, port
- `Backend/core/Database.js` — DB pool, credentials
- `Backend/controllers/CoursesController.js` — controller patterns and status mapping
- `Backend/services/CourseService.js` & `Backend/repositories/CourseRepository.js` — data flow
- `frontend/src/Course.jsx` — example frontend consumption of the API

If something is unclear
- Ask for clarification about desired changes to DB credentials, expected CI/test setup, or whether to centralize API base URLs in the frontend.

After you review this guidance, tell me any gaps you want filled (CI, env, test conventions) and I will iterate.
