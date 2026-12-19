# Full Stack Open — Part 9 (TypeScript)

Submission repository for **Full Stack Open Part 9: TypeScript** (`MOOC.fi`), containing strict TypeScript backends, React + TypeScript frontends, official Playwright test suites, and GitHub Actions CI workflows.

## Repository Structure

| Directory | Description | Stack |
|---|---|---|
| `healthapp/` | Exercises 9.1–9.7: BMI & exercise calculators (CLI + Express API on ports `3000`/`3003`) | Node.js 24, Express 5, TypeScript |
| `patientor/backend/` | Exercises 9.8–9.14, 9.21–9.30: Patientor REST API on port `3001` | Node.js 24, Express 5, Zod 4, TypeScript |
| `patientor/frontend/` | Exercises 9.21–9.30: Patientor React client (Vite preview/dev on port `5173`) | React 19, Material UI 7, React Router 7, TypeScript |
| `course/` | Exercises 9.15–9.16: Course info app with discriminated unions & `assertNever` | React 19, Vite, TypeScript |
| `courseinfo/` | Course info variant with discriminated unions & `assertNever` | React 19, Vite, TypeScript |
| `flightdiaries/backend/` | Exercises 9.17–9.20: Ilari's flight diaries API on port `3000` | Node.js 24, Express 5, Zod 4, TypeScript |
| `flightdiaries/frontend/` | Exercises 9.17–9.20: Flight diaries React client | React 19, Axios, Vite, TypeScript |
| `healthapp-tests/` | Official Playwright API suite for `healthapp` | Playwright Test |
| `patientor-api-tests/` | Official Playwright API suite for `patientor/backend` | Playwright Test |
| `patientor-tests/` | Official Playwright E2E suite for `patientor` (Chromium) | Playwright Test |
| `.github/workflows/` | CI pipelines (`ubuntu-24.04`, Node 24, least-privilege `contents: read`) | GitHub Actions |

## Prerequisites

- **Node.js 24+** (`v24.14.1` verified)
- **npm 11+**
- **Playwright Chromium** (for `patientor-tests`, installed via `npx playwright install chromium`)

## Typecheck, Lint & Build

Run inside each subapp directory:

- **Course apps (`course/`, `courseinfo/`):**
  ```bash
  npm ci
  npm run lint
  npm run build
  ```
- **Flight diaries (`flightdiaries/backend/`, `flightdiaries/frontend/`):**
  ```bash
  # backend
  npm ci --legacy-peer-deps
  npm run tsc
  npm run lint

  # frontend
  npm ci
  npm run lint
  npm run build
  ```
- **Health app (`healthapp/`):**
  ```bash
  npm ci
  npm run tsc
  npm run lint
  ```
- **Patientor (`patientor/backend/`, `patientor/frontend/`):**
  ```bash
  # backend
  npm ci --legacy-peer-deps
  npm run tsc
  npm run lint

  # frontend
  npm ci --legacy-peer-deps
  npm run lint
  npm run build
  ```

## Running the Official Test Suites Locally

> Note: The official test directories (`healthapp-tests/`, `patientor-api-tests/`, `patientor-tests/`) expect the corresponding application servers to be running locally.

### 1. Health App API Tests (`healthapp-tests/`)
1. Start `healthapp` on port `3000`:
   ```bash
   cd healthapp && npm start
   ```
2. Run the suite:
   ```bash
   cd healthapp-tests && npm test
   ```

### 2. Patientor API Tests (`patientor-api-tests/`)
1. Start `patientor/backend` on port `3001`:
   ```bash
   cd patientor/backend && npm start
   ```
2. Run the suite:
   ```bash
   cd patientor-api-tests && npm test
   ```

### 3. Patientor E2E Tests (`patientor-tests/`)
1. Start `patientor/backend` on port `3001`:
   ```bash
   cd patientor/backend && npm start
   ```
2. Build and preview `patientor/frontend` on port `5173`:
   ```bash
   cd patientor/frontend && npm run build && npx vite preview --port 5173
   ```
3. Run the E2E suite:
   ```bash
   cd patientor-tests && npm test
   ```
