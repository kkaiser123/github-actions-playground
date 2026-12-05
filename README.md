# GitHub Actions Playground

Minimal demo app: Java (Spring Boot) backend, Vue frontend, Tauri shell, Playwright tests.

## Prerequisites

JDK 21+, Node.js 24, and Rust (only for the Tauri shell).

## Run

    cd backend && ./mvnw spring-boot:run      # http://localhost:8080/api/hello
    cd frontend && npm install && npm run dev # http://localhost:5173

On Windows PowerShell use `.\mvnw.cmd` instead of `./mvnw`.

Desktop shell in dev mode (starts backend and frontend itself; stop other instances first):

    cd frontend && npm run tauri dev

The built app (`npm run tauri build`) does not bundle the backend: start it separately.

## Test

    cd backend && ./mvnw verify
    cd frontend && npx playwright install chromium && npm run test:e2e

Playwright starts backend and frontend by itself.

## Workflows

| File | Trigger | Does |
|------|---------|------|
| `.github/workflows/ci.yml` | push to `main`, pull request, manual | backend tests, frontend build, Playwright (report uploaded as artifact) |
| `.github/workflows/tauri.yml` | manual | builds Windows installers and uploads them |
