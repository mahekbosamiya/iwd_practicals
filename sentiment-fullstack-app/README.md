# AI Sentiment Analysis Full-Stack Dashboard

Full-stack sentiment analysis web application built with **React (Vite) + Chart.js**, **Python Flask**, **Hugging Face Transformers**, and **MongoDB**.

## Project Structure
- `backend/`: Flask REST API with pretrained Transformer `sentiment-analysis` pipeline and PyMongo persistence.
- `frontend/`: React + Vite dashboard with Chart.js visualization, Web Speech API voice input, and prediction history.

## Quick Start

### 1. Start MongoDB
Ensure MongoDB is running locally on `mongodb://localhost:27017`.

### 2. Backend Setup
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

python -m pip install -r requirements.txt
python app.py
```
The API runs at `http://127.0.0.1:5000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The React app runs at `http://localhost:5173`.
