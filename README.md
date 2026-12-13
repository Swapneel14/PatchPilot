
# 🚀 PatchPilot

### AI-Powered Code Analysis & Competitive Programming Assistant

PatchPilot is an AI-powered code analysis platform designed for developers and competitive programmers. It helps users understand their code quality, evaluate algorithmic efficiency, identify potential issues, and explore optimized solutions through intelligent AI-driven analysis.

---

## ✨ Features

### 🏆 Competitive Mode
Designed for competitive programmers who want to evaluate and improve their problem-solving solutions.

- **Time Complexity Analysis:** Evaluates the time complexity of submitted solutions.
- **Space Complexity Analysis:** Identifies memory usage and auxiliary space requirements.
- **Correctness Evaluation:** Examines the logical correctness of the implementation.
- **Edge Case Detection:** Identifies potential edge cases that could cause incorrect results.
- **Performance Analysis:** Highlights possible TLE and MLE risks.
- **Code Optimization:** Suggests an optimized implementation whenever meaningful improvements are possible.
- **Improvement Suggestions:** Provides actionable recommendations to improve the solution.

### 🔍 Analyse Mode
Designed for developers and students who want to improve their overall coding practices.

- **Code Quality Assessment:** Evaluates the overall quality of submitted code.
- **Readability Analysis:** Examines code readability and structure.
- **Naming Convention Evaluation:** Reviews variable, function, and class naming.
- **Maintainability:** Evaluates how easy the code is to understand and maintain.
- **Category-wise Scoring:** Provides scores across different code quality aspects.
- **Detailed Findings:** Highlights strengths, weaknesses, and areas of improvement.
- **Actionable Recommendations:** Provides suggestions to improve coding practices.

### ⚡ Additional Capabilities

- AI-powered analysis using Large Language Models.
- Structured and validated AI responses using Pydantic.
- Separate analysis pipelines for different modes.
- Responsive user interface for desktop and mobile devices.
- FastAPI-based backend architecture.

---

# 📸 Application Preview

## 🖥️ Desktop & 📱 Mobile View

| Desktop View | Mobile View |
|:---:|:---:|
 <img src="images/home_des.png" width="100%" alt="PatchPilot Desktop View"> | <img src="images/home_mob.png" width="100%" alt="PatchPilot Mobile View"> 

---

# 🏆 Competitive Mode

Competitive Mode evaluates submitted competitive programming solutions and provides detailed feedback on correctness, complexity, performance, and optimization opportunities.

| Input | Analysis Output |
|:---:|:---:|
 <img src="images/compi_in.png" width="100%" alt="Competitive Mode Input"> | <img src="images/compi_out.png" width="100%" alt="Competitive Mode Analysis Output"> 

### Optimized Code

<img src="images/optimized_code.png" width="100%" alt="Competitive Mode Optimized Code">

---

# 🔍 Analyse Mode

Analyse Mode evaluates code quality and provides insights into readability, maintainability, naming conventions, and other important programming practices.

| Input | Analysis Output |
|:---:|:---:|
 <img src="images/analysis_in.png" width="100%" alt="Analyse Mode Input"> | <img src="images/analysis_out.png" width="100%" alt="Analyse Mode Analysis Output"> 

---

# 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Axios

### Backend
- Python
- FastAPI
- Pydantic
- LangChain
- LangChain-Groq

### AI & LLM
- Groq API
- OpenAI GPT-OSS-120B

### Deployment
- Vercel

---

# 🏗️ Architecture

PatchPilot follows a modular architecture with separate analysis pipelines for Competitive Mode and Analyse Mode.

```text
                 User
                   |
                   v
           React + Vite Frontend
                   |
                   v
               Axios
                   |
                   v
             FastAPI Backend
                   |
          +--------+--------+
          |                 |
          v                 v
    Competitive Mode    Analyse Mode
          |                 |
          v                 v
     LangChain Chain    LangChain Chain
          |                 |
          +--------+--------+
                   |
                   v
                Groq API
                   |
                   v
             Large Language Model
                   |
                   v
          Pydantic Output Parser
                   |
                   v
          Structured JSON Response
                   |
                   v
             React Frontend
```

---

# 📂 Project Structure

```text
PatchPilot/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   │
│   │   ├── core/
│   │   │
│   │   ├── integrations/
│   │   │   └── llm/
│   │   │
│   │   ├── modules/
│   │   │   ├── analyse/
│   │   │   └── competitive/
│   │   │
│   │   ├── schemas/
│   │   │
│   │   └── main.py
│   │
│   ├── index.py
│   └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── routes/
    │   ├── services/
    │   └── hooks/
    │
    ├── package.json
    └── vite.config.js
```

---

# ⚙️ Getting Started

Follow these steps to run PatchPilot locally.

## 1. Clone the Repository

```bash
git clone https://github.com/Swapneel14/PatchPilot.git
cd PatchPilot
```

## 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
LLM_PROVIDER=groq
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
```

Start the FastAPI server:

```bash
python -m uvicorn app.main:app --reload
```

Backend will be available at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

## 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

---

# 🔌 API Endpoints

| Method | Endpoint | Description |
|:---:|---|---|
| POST | `/api/competitive/` | Analyse competitive programming solutions |
| POST | `/api/analyse/` | Analyse code quality and programming practices |

---

# 🔐 Environment Variables

### Backend

| Variable | Description |
|---|---|
| `LLM_PROVIDER` | LLM provider selection |
| `GROQ_API_KEY` | Groq API authentication key |
| `GROQ_MODEL` | LLM model selection |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL |

---

# 🚀 Future Improvements

- More programming language support.
- Enhanced code optimization capabilities.
- Improved analysis accuracy.
- Advanced performance and scalability improvements.
- More comprehensive code quality metrics.

---

# 👨‍💻 Author

**Swapneel Sarkar**

B.Tech Computer Science and Technology  
IIEST Shibpur

- GitHub: [Swapneel14](https://github.com/Swapneel14)
- LinkedIn: [Swapneel Sarkar](https://www.linkedin.com/)

---

<p align="center">
  Built with ❤️ using React, FastAPI, LangChain and Groq.
</p>
