# Project: Geometry Drawing API + Frontend

This project implements a simple **AI-powered geometry engine**.  
A user can submit a natural language query (e.g., *"Draw a right angle triangle and a circle touching all three sides"*), and the backend generates a **JSON drawing specification**, which the frontend renders on a HTML canvas.

## Directory Structure

### Backend (`backend/`)
```
backend/
│ .env
│ main.py
│ requirements.txt
│
├── config/
│   └── config.py
│
└── pkg/
    ├── controller/
    │   └── controller.py
    └── services/
        └── services.py
```

### Frontend (`frontend/`)
```
frontend/
│ package.json
│ package-lock.json
│
└── src/
    ├── api/
    │   └── generateShape.js
    ├── utils/
    │   └── constants.js
    │
    ├── App.js
    ├── App.css
    ├── index.js
    └── index.css
```

## Features

- REST API to receive user geometry queries  
- Integration with LLM to convert queries into structured JSON  
- JSON contains canvas size and shape definitions (triangle, circle, etc.)  
- React frontend renders shapes based on JSON  
- Simple UI with input box and canvas  

## Technologies Used

- **Backend:** Python, FastAPI  
- **LLM:** Gemini (or any compatible model)  
- **Frontend:** React.js  
- **Rendering:** HTML5 Canvas  

## Running the Project

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend runs at:

```
http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

## Usage

1. Enter a natural language description of a shape  
2. Click **Generate**  
3. The frontend calls the backend  
4. Backend returns JSON  
5. Canvas draws the shapes automatically

## Deliverable

This code is provided as part of the **Miran World AI/ML task**.

## Author

**Pratyay Prasoon**
Email: pratyayprasoon@gmail.com