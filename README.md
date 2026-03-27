# News Test Task

## Stack

- Backend: Node.js + Express + SQLite + Sequelize
- Frontend: React + Bootstrap

## Required environment variables

### Backend

Copy `backend/.env.example` to `backend/.env` and set:

- `NEWS_API_KEY`

Example:

```env
PORT=5000
NEWS_API_KEY=your_newsdata_api_key
NEWS_API_URL=https://newsdata.io/api/1/latest?language=en&size=10&removeduplicate=1&image=1
```

### Frontend

Copy `frontend/.env.example` to `frontend/.env`

## Run backend

```bash
cd backend
npm install
npm start
```

## Run frontend

```bash
cd frontend
npm install
npm run dev
```
