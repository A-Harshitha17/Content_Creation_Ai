# 🚀 NexGen AI — Content Creation Studio

A full-stack AI-powered content creation system built with **React + FastAPI + OpenAI (GPT-4 + DALL-E 3)**.

---

## 📁 Project Structure

```
content-ai/
├── backend/
│   ├── main.py              # FastAPI server with all AI endpoints
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # API keys (add your OpenAI key here)
│
├── frontend/
│   ├── index.html           # HTML entry point
│   ├── vite.config.js       # Vite config with proxy to backend
│   ├── package.json         # Node dependencies
│   └── src/
│       ├── main.jsx         # React entry point
│       ├── App.jsx          # Root layout + routing
│       ├── index.css        # Global styles + CSS variables
│       ├── utils/
│       │   └── api.js       # Axios API calls to FastAPI
│       ├── components/
│       │   ├── Sidebar.jsx      # Left navigation sidebar
│       │   ├── OutputCard.jsx   # Displays generated content
│       │   └── FormControls.jsx # Reusable Input/Select/Button
│       └── pages/
│           ├── BlogPage.jsx     # Blog post generator
│           ├── SocialPage.jsx   # Social media caption generator
│           ├── ProductPage.jsx  # Product description generator
│           ├── ImagePage.jsx    # DALL-E 3 image generator
│           └── IdeasPage.jsx    # Content ideas generator
│
├── start.sh                 # One-command startup (Mac/Linux)
├── start.bat                # One-command startup (Windows)
└── README.md
```

---

## ⚙️ Prerequisites

| Tool        | Version  | Install |
|-------------|----------|---------|
| Python      | 3.9+     | https://python.org |
| Node.js     | 18+      | https://nodejs.org |
| OpenAI Key  | Any plan | https://platform.openai.com |

---

## 🔑 Step 1 — Add Your OpenAI API Key

Open `backend/.env` and replace the placeholder:

```env
OPENAI_API_KEY=sk-your-actual-openai-api-key-here
```

> 💡 Get your key at: https://platform.openai.com/api-keys

---

## 🐍 Step 2 — Setup Backend (FastAPI)

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Mac/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the backend server
uvicorn main:app --reload --port 8000
```

✅ Backend running at: **http://localhost:8000**
✅ API Docs at: **http://localhost:8000/docs**

---

## ⚛️ Step 3 — Setup Frontend (React + Vite)

Open a **new terminal window**:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the frontend dev server
npm run dev
```

✅ Frontend running at: **http://localhost:3000**

---

## 🎬 Step 4 — Open the App

Go to **http://localhost:3000** in your browser.

You should see the NexGen AI Content Studio with 5 tools in the sidebar.

---

## 🛠️ Features & API Endpoints

### 1. 📝 Blog Writer
- **Endpoint**: `POST /api/generate/blog`
- **Input**: topic, tone, length (short/medium/long), keywords
- **Output**: Full SEO-structured blog post with H2/H3 headings
- **Example**: Topic = "AI in Healthcare" → 800-word article

### 2. 📱 Social Media Captions
- **Endpoint**: `POST /api/generate/social`
- **Input**: topic, platform (Instagram/Twitter/LinkedIn/Facebook), tone, hashtags
- **Output**: Platform-optimized caption with hashtags
- **Example**: Instagram post about "Monday Motivation" with 8 hashtags

### 3. 🛍️ Product Descriptions
- **Endpoint**: `POST /api/generate/product`
- **Input**: product name, features, target audience, tone
- **Output**: Persuasive product copy with hook + benefits + CTA
- **Example**: AirPods Pro → luxury tech description

### 4. 🎨 Image Generation (DALL-E 3)
- **Endpoint**: `POST /api/generate/image`
- **Input**: text prompt, style (realistic/artistic/minimalist/cinematic), size
- **Output**: AI-generated image URL from DALL-E 3
- **Example**: "Futuristic Tokyo at night" → 1024×1024 image

### 5. 💡 Idea Generator
- **Endpoint**: `POST /api/generate/ideas`
- **Input**: niche/topic, content type (blog/YouTube/Instagram/podcast)
- **Output**: 10 numbered content ideas with titles + descriptions
- **Example**: "Fitness for busy moms" → 10 YouTube video ideas

---

## 🎯 Exact Output Example

### Blog Post Output:
```
## The Future of AI in Healthcare: Transforming Patient Care

### Introduction
Artificial intelligence is no longer science fiction...

### Key Applications
1. **Early Disease Detection** — AI algorithms can analyze...
2. **Drug Discovery** — Machine learning models reduce...

### Challenges & Ethical Considerations
...

### Conclusion
The integration of AI in healthcare represents...
```

### Social Media Output (Instagram):
```
✨ Monday mornings hit different when you have a purpose 🌟

Transform your mindset this week. Every small step forward is progress.
Remember: You don't have to be perfect, you just have to show up.

Drop a 💪 if you're ready to crush this week!

#MondayMotivation #Mindset #GrowthMindset #MondayVibes
#Motivation #Inspiration #SuccessMindset #PositiveVibes
```

### Product Description Output:
```
**Hear Every Detail. Miss Nothing.**

Introducing the AirPods Pro Max — where engineering meets artistry.

✦ Key Benefits:
• Industry-leading Active Noise Cancellation
• 30-hour battery life with case
• Spatial Audio for cinema-like immersion
• Premium aluminum and mesh textile build

Built for those who refuse to compromise on sound quality.

→ Experience the difference. Order yours today.
```

---

## 🚀 One-Command Start (Mac/Linux)

```bash
chmod +x start.sh && ./start.sh
```

---

## 🔧 Troubleshooting

| Issue | Fix |
|-------|-----|
| `OPENAI_API_KEY` error | Add your key to `backend/.env` |
| Port 8000 in use | `kill -9 $(lsof -ti:8000)` |
| Port 3000 in use | `kill -9 $(lsof -ti:3000)` |
| CORS error | Ensure backend is running before frontend |
| `npm install` fails | Use Node.js 18+ (`node --version`) |
| DALL-E error | Ensure your OpenAI plan supports image generation |

---

## 🧠 Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Frontend  | React 18 + Vite 5   |
| Styling   | Pure CSS + CSS Vars |
| UI Motion | CSS Animations      |
| Backend   | FastAPI (Python)    |
| AI Text   | OpenAI GPT-3.5/4    |
| AI Images | OpenAI DALL-E 3     |
| HTTP      | Axios               |
| Markdown  | react-markdown      |
| Toasts    | react-hot-toast     |

---

## 📄 License

MIT — Free to use, modify, and distribute.
