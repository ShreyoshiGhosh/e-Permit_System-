# E-Permit System

A complete electronic permit-to-work management application built to issue, review, and approve **Hot Permits** and **Cold Permits**. It features role-based access control (Admin, Supervisor, Worker), digital checklists, and status tracking.

---

## 🚀 Tech Stack

### Backend
* **FastAPI** — Python high-performance asynchronous API framework
* **Supabase** — PostgreSQL database, authentication, and client SDK
* **Pydantic** — Data validation schemas

### Frontend
* **React 19** (Vite) — Modern single-page app framework
* **TailwindCSS v4** — Utility-first styling framework
* **Axios** — API communication
* **Lucide React** — Premium icon library

---

## 🛠️ Project Structure

```text
E-Permit System/
├── backend/
│   ├── .venv/                  # Python virtual environment
│   ├── .env                    # Backend environment configurations
│   └── app/
│       ├── main.py             # FastAPI entrypoint & middleware
│       ├── database.py         # Supabase client instantiation
│       ├── schemas.py          # Pydantic request/response structures
│       └── routers/
│           ├── auth.py         # Login & credentials router
│           ├── admin.py        # Administrative actions router
│           └── permits.py      # Permit generation, list, & status updates
│
├── frontend/
│   ├── src/                    # React components and views
│   ├── index.html
│   ├── package.json            # React project dependencies
│   ├── vite.config.js          # Vite config
│   └── eslint.config.js        # Lint settings
│
└── .gitignore                  # Global gitignore file
```

---

## ⚙️ Setup & Installation

### Prerequisite
* Python 3.10+
* Node.js v18+ & npm

---

### 1. Backend Setup

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv .venv
   ```

3. Activate the virtual environment:
   * **Windows (PowerShell):**
     ```powershell
     .venv\Scripts\Activate.ps1
     ```
   * **Linux/macOS:**
     ```bash
     source .venv/bin/activate
     ```

4. Install dependencies (e.g., `fastapi`, `uvicorn`, `supabase`, `python-dotenv`):
   ```bash
   pip install fastapi uvicorn supabase python-dotenv pydantic
   ```

5. Create a `.env` file in the `backend/` folder:
   ```env
   SUPABASE_URL="your-supabase-url"
   SUPABASE_KEY="your-supabase-anon-key"
   ```

6. Run the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The API will be available at `http://127.0.0.1:8000/` and interactive docs at `http://127.0.0.1:8000/docs`.

---

### 2. Frontend Setup

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open the browser at `http://localhost:5173/` (or the URL outputted in your console).

---

## 🗄️ Database Tables (Supabase)

This project relies on the following PostgreSQL tables configured in Supabase:
1. `issue_permit` — Stores general permit fields (permit issue numbers, departments, locations, date, and current status).
2. `hot_permit` — Stores hot-work-specific checklist items and flags (linked to `issue_permit` via `permit_issue_id`).
3. `cold_permit` — Stores cold-work-specific checklist items and flags (linked to `issue_permit` via `permit_issue_id`).
