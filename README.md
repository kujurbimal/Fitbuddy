# Fitbuddy

**Your AI Fitness Companion** — a fitness and nutrition tracking platform for web and Android, designed for a global audience.

Fitbuddy helps people track meals, calories, macronutrients, hydration, workouts and progress. The product roadmap includes AI-assisted meal planning and food recognition. Nutrition estimates must be reviewed by users and are not medical advice.

## Project structure

- `frontend_web/` — React web application (GitHub Pages deployment)
- `backend/` — FastAPI service scaffold
- `mobile/` — Expo / React Native implementation notes
- `sql/` — PostgreSQL schema
- `infra/` — container infrastructure

## Web app

After the repository is renamed to `Fitbuddy` and GitHub Pages is enabled, the intended URL is:

`https://kujurbimal.github.io/Fitbuddy/`

The GitHub Actions workflow builds `frontend_web` and publishes its build output to Pages.

## Run locally

```bash
cd frontend_web
npm install
npm start
```

## Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API docs are available at `/docs` when the API is running.

## Current implementation status

This repository is an early scaffold, not a production-ready MyFitnessPal replacement. Authentication, secure persistent storage, validated nutrition data, barcode integration, AI food estimation, privacy controls and production deployment still require implementation and testing.

## Brand

- Product: **Fitbuddy**
- Tagline: **Your AI Fitness Companion**
- Initial app target: Android
- Web: GitHub Pages
- Backend: FastAPI
- Database direction: PostgreSQL / Supabase
