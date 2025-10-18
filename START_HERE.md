# 🚀 Quick Start Guide - PaerPodcast

## ✅ Setup Complete!

All files are in place and ready to run.

---

## 🎯 Start the Application

### Option 1: Automatic Start (Recommended)

**Windows:**
```bash
quick-start.bat
```

**Mac/Linux:**
```bash
chmod +x quick-start.sh
./quick-start.sh
```

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
node server.js
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Option 3: Using NPM Scripts (from root)
```bash
npm run dev
```

---

## 🌐 Access the Application

Once started, open your browser:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/health

---

## 📝 How to Use

### 1. Create a Project
- Click "Start Creating Free" or "New Project"
- Upload a PDF research paper
- Enter project details (title, description)
- Select difficulty level (Beginner/Intermediate/Expert)
- Choose AI persona (Professor/Storyteller/Casual/Debate)
- Select languages (Hindi, Tamil, Telugu, etc.)
- Click "Generate Content"

### 2. View Projects
- Go to "My Projects" to see all your projects
- Filter by status (All/Completed/Processing/Failed)
- Search for specific projects
- Click "View" to see completed projects

### 3. Watch & Learn
- Play the video presentation
- Switch languages in real-time
- Read the transcript
- Take interactive quizzes
- Download content for offline use

### 4. Track Impact
- Visit "Impact Dashboard"
- See environmental metrics (paper saved, CO2 reduced)
- View language statistics
- Track learning hours

---

## 🔧 Troubleshooting

### Upload Failed?

**Check these:**

1. **Backend is running:**
   ```bash
   curl http://localhost:5000/health
   ```
   Should return: `{"status":"healthy",...}`

2. **File size:** PDFs must be under 50MB

3. **File type:** Only PDF files are supported

4. **CORS:** Frontend must be on port 3000

### Port Already in Use?

**Backend (5000):**
Edit `backend/.env` or `backend/server.js` and change PORT

**Frontend (3000):**
Edit `frontend/vite.config.js` and change the port

### Dependencies Missing?

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

---

## 🎨 Features Available

✅ PDF Upload & Processing
✅ AI Script Generation (Teacher-Student Dialogue)
✅ Multi-language Support (12+ Indian Languages)
✅ Interactive Quiz System
✅ Video Presentation UI
✅ Real-time Language Switching
✅ Project Dashboard
✅ Impact Tracking
✅ Download Options
✅ Responsive Design
✅ Real-time Updates (WebSocket)

---

## 🔑 Environment Variables

Create/edit `backend/.env`:

```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# OpenAI (Optional - uses mock data if not provided)
OPENAI_API_KEY=your_openai_api_key_here

# Logging
LOG_LEVEL=info
```

**Note:** The app works without OpenAI API key using mock data for demo purposes.

---

## 📊 API Endpoints

### Upload
- `POST /api/upload` - Upload PDF and create project

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### AI
- `POST /api/ai/generate-script` - Generate script
- `POST /api/ai/generate-quiz` - Generate quiz
- `POST /api/ai/generate-slides` - Generate slides
- `GET /api/ai/languages` - Get supported languages
- `GET /api/ai/health` - Check AI service status

### Analytics
- `GET /api/analytics` - Get analytics data
- `GET /api/analytics/languages/:lang` - Language-specific stats

---

## 🎤 Demo Tips

### For Hackathon Presentation:

1. **Start with Impact** (30 sec)
   - "1.4 billion Indians can't access research in their language"
   - Show the problem clearly

2. **Show the Solution** (30 sec)
   - Upload a PDF
   - Select multiple languages
   - Click generate

3. **Demonstrate Features** (90 sec)
   - Play the generated content
   - Switch languages live
   - Take a quiz
   - Show impact dashboard

4. **Close with Vision** (30 sec)
   - Democratizing knowledge
   - Environmental impact
   - Future potential

### Sample Demo Script:
"Imagine transforming this dense AI research paper into an engaging podcast in Hindi, Tamil, and Telugu - with video, slides, and quizzes - all in 5 minutes. Watch this..."

---

## 🏆 Winning Points

- ✨ **Innovation:** AI + Multi-language + Auto-video generation
- 🌍 **Impact:** 1.4B potential users, education democratization
- 💻 **Technical:** Complex AI pipeline, real-time processing
- 🎨 **Design:** Professional UI, smooth animations
- 🎯 **Execution:** Working demo, not just slides
- 💚 **Social Good:** Environmental + Educational impact

---

## 📚 Documentation

- **README.md** - Complete project documentation
- **HACKATHON_ROADMAP.md** - Strategy and pitch deck
- **IMPLEMENTATION_COMPLETE.md** - Feature summary
- **FINAL_SETUP.md** - Detailed setup guide
- **STATUS.md** - Project status

---

## 🆘 Need Help?

### Common Issues:

**"Cannot find module"**
→ Run `npm install` in root, frontend, and backend

**"Port already in use"**
→ Change port in config files or kill the process

**"Upload failed"**
→ Check backend is running on port 5000

**"CORS error"**
→ Ensure frontend is on port 3000

---

## 🎉 You're Ready!

Everything is set up and ready to go. Just run:

```bash
npm run dev
```

Then open http://localhost:3000 and start creating!

---

**Built with ❤️ for democratizing knowledge**

Good luck with your hackathon! 🏆
