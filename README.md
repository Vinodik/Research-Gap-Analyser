# 🔬 ResearchGap AI – Intelligent Research Gap Analysis & Research Assistant

**ResearchGap AI** is an AI-powered academic research assistant designed for students, scholars, researchers, and university institutions. It automates the discovery, extraction, correlation, and clustering of unresolved research limitations across scientific literature, transforming a manual research process into an AI-assisted workflow.

---

## 🌟 Key Features

1. **Intelligent Paper Processing**: Upload PDFs, DOCX, TXT, or images. Extracts abstracts, problem statements, methodologies, datasets, algorithms, and key results.
2. **Automated Research Gap Identification**: Automatically detects individual and recurring limitations across multiple research papers.
3. **Gap Correlation & Semantic Clustering**: Clusters related gaps into actionable research categories (*Model Generalization*, *Real-time Latency*, *Dataset Bias*) using TF-IDF & cosine similarity.
4. **"Version 2" Architecture Proposals**: Gemini AI analyzes gap clusters to propose novel, publishable V2 research project directions with estimated accuracy/latency gains.
5. **Streaming AI Research Assistant**: Interactive ChatGPT-like conversational assistant with Server-Sent Events (SSE) progressive streaming, markdown rendering, and text-to-speech.
6. **Multilingual Support**: Real-time interface & AI query localization in **English, Kannada (ಕನ್ನಡ), Hindi (हिंदी), Telugu (తెలుగు), Tamil (தமிழ்), and Malayalam (മലയാളം)**.
7. **Voice Input & Output**: Native Web Speech Recognition voice composer and speech synthesis text-to-speech engine.
8. **Multi-Paper Comparison Matrix**: Side-by-side comparison tables across selected papers to uncover common gaps and synthesis opportunities.
9. **Permitted Publication Search**: Integrates with arXiv and CrossRef APIs to search public paper metadata without bypassing paywalls or authentication.
10. **Professional PDF Report Generation**: Generates and downloads formal academic research gap and literature review reports with ReportLab formatting.

---

## ⚡ Quick Demo Login Credentials

You can test the application using the built-in **⚡ One-Click Demo Sign In** on the login page or manually enter:

- **Email:** `manjunath@gmail.com`
- **Password:** `manjunath@123`

---

## 🛠️ Technology Stack

### Frontend
- **React.js (Vite)** + **TypeScript**
- **Tailwind CSS** + Custom Glassmorphism UI
- **Lucide React** icons
- **Recharts** interactive chart engine
- **React Markdown** + **Remark GFM**
- **Axios**

### Backend
- **Python 3.11** + **FastAPI**
- **Uvicorn**
- **SQLAlchemy ORM** + **SQLite Database**
- **PyMuPDF (`fitz`)**, **`python-docx`**, **Pillow**
- **ReportLab** PDF Engine
- **scikit-learn** (TF-IDF & Cosine Similarity)

### AI Model Engine
- **Google Gemini API** (`gemini-3.8-flash`) via `google-genai` SDK

---

## 💻 How to Run (Step-by-Step Terminal Commands)

### 📌 Terminal 1: Start Backend Server (Python FastAPI)

#### On Windows (PowerShell):
```powershell
# 1. Navigate to backend directory
cd "C:\Users\vinod\Downloads\Research Gap Analyser\backend"

# 2. Create Python virtual environment (if not already created)
python -m venv venv

# 3. Activate virtual environment
.\venv\Scripts\activate

# 4. Install backend dependencies
pip install -r requirements.txt

# 5. Initialize SQLite Database & Seed Demo User
python -c "from app.database.init_db import init_db; init_db()"

# 6. Start FastAPI server on port 8000
uvicorn app.main:app --reload --port 8000
```

#### On Linux / macOS / Bash:
```bash
# 1. Navigate to backend directory
cd backend

# 2. Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install backend dependencies
pip install -r requirements.txt

# 4. Initialize SQLite Database & Seed Demo User
python3 -c "from app.database.init_db import init_db; init_db()"

# 5. Start FastAPI server on port 8000
uvicorn app.main:app --reload --port 8000
```

> **Backend API Swagger Documentation:** `http://localhost:8000/docs`

---

### 📌 Terminal 2: Start Frontend Application (React + Vite)

#### On Windows / Linux / macOS:
```bash
# 1. Open a second terminal window and navigate to frontend directory
cd "C:\Users\vinod\Downloads\Research Gap Analyser\frontend"

# 2. Install Node.js packages
npm install

# 3. Start Vite development server
npm run dev
```

> **Frontend Web Application URL:** `http://localhost:5173`

---

## 🔑 Environment Configuration (`backend/.env`)

Ensure `backend/.env` contains your configuration:

```env
PORT=8000
HOST=0.0.0.0
ENV=development
DATABASE_URL=sqlite:///./researchgap.db
JWT_SECRET_KEY=super_secret_jwt_key_researchgap_ai_2025_change_in_production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.8-flash
UPLOAD_DIR=uploads
GENERATED_REPORTS_DIR=generated_reports
MAX_FILE_SIZE_MB=25
CORS_ORIGINS=["http://localhost:5173", "http://127.0.0.1:5173"]
```

---

## 🛡️ Security & Privacy
- Zero hardcoded API keys.
- Complete SQLite local persistence.
- JWT Authentication with direct bcrypt password hashing.
- File upload sanitization and path traversal prevention.
