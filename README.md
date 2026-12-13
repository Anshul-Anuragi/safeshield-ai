# SafeShield AI

**SafeShield AI** is an AI-powered cybersecurity platform for detecting fake and impersonated investment/fintech Android applications (APKs) using a multi-agent analysis pipeline and Explainable AI.

## Purpose

Fake investment and payment clone apps (e.g., `growww.apk` impersonating `Groww`, or `phonepay.apk` impersonating `PhonePe`) often mimic official app names and logos while requesting dangerous permissions (`READ_SMS`, `SEND_SMS`, `READ_CONTACTS`, `ACCESS_FINE_LOCATION`) from unverified publisher accounts. SafeShield AI analyzes uploaded `.apk` files, scores risk from `0–100`, and explains why an app was flagged or verified.

## Features (MVP Vertical Slice)

- **APK Upload & Sample Testing (`/upload`)**: Drag-and-drop `.apk` upload or 1-click testing with built-in sample profiles (`growww.apk`, `phonepay.apk`, `groww.apk`, `phonepe.apk`).
- **Multi-Agent Backend Pipeline (`backend/app/agents/`)**:
  - `APKAgent`: Extracts app name, package ID, and permissions (via `androguard`, ZIP/manifest inspection, or heuristic fallback).
  - `PermissionAgent`: Scores dangerous Android permissions.
  - `NameAgent` & `LogoAgent`: Detects brand impersonation against verified official fintech apps and package IDs.
  - `DeveloperAgent`: Evaluates publisher trust signals.
  - `RiskAgent` & `ReportAgent`: Computes the weighted `0–100` risk score (`LOW` / `MEDIUM` / `HIGH`) and human-readable Explainable AI findings.
- **Scan History & Detailed Reports (`/history`, `/report/[id]`)**: Persisted in SQLite (`safeshield.db`) via SQLAlchemy.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Axios, Lucide Icons
- **Backend**: FastAPI, SQLAlchemy, SQLite, Pydantic Settings, Python 3

## Local Setup

### 1. Backend

```bash
cd backend
pip install fastapi uvicorn sqlalchemy pydantic-settings python-multipart
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://127.0.0.1:8000` (Swagger docs at `/docs`).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## API Endpoints

- `GET /` — Health check
- `POST /upload` — Upload and analyze an `.apk` file
- `POST /scan-sample/{sample_name}` — Analyze a built-in sample (`growww.apk`, `phonepay.apk`, `groww.apk`, `phonepe.apk`)
- `GET /history` — List all past scans
- `GET /report/{scan_id}` — Fetch full explainable AI report for a scan
