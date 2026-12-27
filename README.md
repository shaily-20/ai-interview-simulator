# 🎯 AI Interview Simulator

A full-stack web application that helps you prepare for interviews with AI-powered mock questions and intelligent feedback analysis.

---

## 📸 Screenshots

| Login | Registration | Dashboard |
|:---:|:---:|:---:|
| ![Login](aiinlogin.jpg) | ![Register](aiinregister.jpg) | ![Dashboard](aiindash.jpg) |

| Start Interview | Full Page View | Difficulty Levels |
|:---:|:---:|:---:|
| ![Start](startprep.jpg) | ![Full Page](aiinfullpageview.jpg) | ![Difficulty](aiindifficulty.jpg) |

| Performance Tracking |
|:---:|
| ![Tracking](aiintrack.jpg) |

---

## ✨ Features

- 🤖 **AI-Powered Questions** – OpenAI generates intelligent interview questions
- 📝 **Text Input** – Or type your responses directly
- 💬 **Instant Feedback** – Get detailed analysis and scoring for each answer
- 📊 **Performance History** – Track your progress over time
- 🔐 **Secure Authentication** – JWT-based user login system

---

## 🛠️ Tech Stack

### **Backend**
- **Node.js** – JavaScript runtime
- **Express.js** – Web application framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **OpenAI API** – AI question & feedback generation
- **JWT** – Secure authentication


### **Frontend**
- **React 18** – UI library
- **Vite** – Fast build tool
- **React Router** – Navigation
- **Axios** – HTTP client
- **CSS3** – Styling & responsive design


---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18.0.0
- MongoDB (local or MongoDB Atlas)
- OpenAI API Key ([Get one here](https://platform.openai.com/account/api-keys))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-interview-simulator.git
cd ai-interview-simulator
```

2. **Setup MongoDB** (using Docker)
```bash
docker run -d -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:7
```

3. **Setup Backend**
```bash
cd backend
cp .env.example .env
```
Edit `.env` with your credentials:
```env
MONGODB_URI=mongodb://admin:password@localhost:27017/ai-interview?authSource=admin
JWT_SECRET=your_secret_key_here
OPENAI_API_KEY=sk-your-openai-key
```

```bash
npm install
npm run dev
```

4. **Setup Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

5. **Open your browser**
```
http://localhost:3000
```

---

## 🐳 Docker Deployment

Run everything with Docker Compose:

```bash
cp backend/.env.example .env
# Edit .env with your credentials

docker compose up --build
```

Access the app at `http://localhost:3000`

## ☁️ Vercel Deployment

The repository can be deployed as one Vercel project. The frontend is built from
`frontend/`, and requests under `/api/` are handled by the Express backend.

1. Import this repository into Vercel and leave **Root Directory** set to `.`.
2. Add these environment variables in the Vercel project settings:
   - `MONGODB_URI` — a MongoDB Atlas connection string
   - `JWT_SECRET` — a long, random secret
   - `OPENAI_API_KEY` — your OpenAI API key
3. Deploy. `vercel.json` configures the build and routes; the frontend uses the
   same-origin `/api` path, so no `VITE_API_URL` is needed.

Keep these values in Vercel's environment-variable settings; do not add them to
the frontend or commit them to the repository.

---

## 📁 Project Structure

```
├── backend/
│   ├── config/           # Database & API configuration
│   ├── controllers/      # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic & OpenAI
│   ├── middleware/      # Auth, validation, errors
│   └── server.js        # Express app entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API client
│   │   ├── hooks/       # Custom React hooks
│   │   ├── context/     # Global state (Auth)
│   │   ├── styles/      # CSS files
│   │   └── App.jsx      # Root component
│   └── index.html       # Entry HTML
│
└── docker-compose.yml   # Multi-container setup
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create new account |
| `POST` | `/api/auth/login` | Login user |
| `POST` | `/api/interviews/start` | Start a new interview |
| `POST` | `/api/interviews/:id/respond` | Submit answer |
| `POST` | `/api/interviews/:id/end` | End interview |
| `GET` | `/api/feedback/:id` | Get interview feedback |

---

## 📝 How It Works

1. **Sign Up** – Create an account with email and password
2. **Start Interview** – Choose difficulty level (easy, medium, hard)
3. **Answer Questions** – Record voice or type your answers
4. **Get Feedback** – AI analyzes your response and provides scoring
5. **Review History** – Track all your interviews and progress

---

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- HTTP security headers (Helmet)
- CORS protection
- Rate limiting on API endpoints
- Input validation

---


### OpenAI API Errors
- Verify your API key is valid
- Check you have API credits available
- Ensure you're not exceeding rate limits

---

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

---



<div align="center">

**⭐ If you find this helpful, please give it a star!**

</div>
