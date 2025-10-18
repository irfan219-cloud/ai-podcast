# 🎙️ PaerPodcast - AI-Powered Educational Platform

Transform research papers into engaging multilingual podcasts with AI-generated content, interactive quizzes, and video presentations.

## 🌟 Features

### Core Features
- 📄 **PDF Upload & Processing** - Extract text from research papers
- 🤖 **AI Content Generation** - Powered by Ollama (local AI)
- 🎙️ **Podcast Creation** - Text-to-speech in multiple languages
- 📹 **Video Presentations** - Slide-based presentations with audio
- ❓ **Interactive Quizzes** - Auto-generated comprehension tests
- 🌐 **Multilingual Support** - 12+ Indian languages

### Advanced Features
- 🎨 **Theme Switcher** - 3 professional color schemes
- 📊 **Analytics Dashboard** - Track engagement and progress
- 🤖 **AI Assistant** - Voice-enabled tutor
- 🔑 **API Key Manager** - Secure key management
- 🎯 **Difficulty Levels** - Beginner, Intermediate, Expert
- 👤 **AI Personas** - Professor, Storyteller, Casual, Debate

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Ollama (for AI generation)
- Windows/Linux/Mac

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/irfan219-cloud/ai-podcast.git
cd ai-podcast
```

2. **Install dependencies**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

3. **Set up environment variables**
```bash
# Backend .env
cd backend
copy .env.example .env
```

Edit `.env`:
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# AI Configuration
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=gemma3:1b

# Optional: Google Cloud TTS
GOOGLE_CLOUD_TTS_API_KEY=your_key_here
```

4. **Install and start Ollama**
```bash
# Download from: https://ollama.ai
ollama serve

# Pull a model
ollama pull gemma3:1b
```

5. **Start the application**

**Option A - Using batch files (Windows):**
```bash
# Terminal 1: Start backend
1-start-backend.bat

# Terminal 2: Start frontend
2-start-frontend.bat
```

**Option B - Manual start:**
```bash
# Terminal 1: Backend
cd backend
node server.js

# Terminal 2: Frontend
cd frontend
npm run dev
```

6. **Open your browser**
```
http://localhost:3000
```

## 📖 Usage

### Creating a Project

1. Click "Create Project"
2. Upload a PDF research paper
3. Enter project details:
   - Title
   - Description (optional)
   - Difficulty level
   - AI persona
   - Target languages
4. Click "Generate Content"
5. Wait for AI processing (30-60 seconds)

### Viewing Projects

1. Go to Dashboard
2. Click on any project
3. Explore tabs:
   - **Podcast** - Listen to AI-generated audio
   - **Video** - Watch slide presentation with audio
   - **Transcript** - Read the full script
   - **Quiz** - Test your understanding

### Video Presentation

1. Click "Video" tab
2. Click Play ▶️ to start
3. Use Next/Previous to navigate slides
4. Audio plays automatically
5. Change language from dropdown
6. Toggle voice gender (Male/Female)

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- Framer Motion
- React Router
- Lucide Icons

### Backend
- Node.js
- Express
- PDF-Parse
- Ollama (AI)
- Google Cloud TTS (optional)

### AI & ML
- Ollama (Local LLM)
- Models: gemma3:1b, llama2, mistral
- Browser Speech Synthesis API

## 📁 Project Structure

```
ai-podcast/
├── backend/
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic
│   ├── models/          # Data models
│   ├── utils/           # Utilities
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── App.jsx      # Main app
│   └── public/          # Static assets
└── docs/                # Documentation
```

## 🌐 Supported Languages

- Hindi (हिन्दी)
- Tamil (தமிழ்)
- Telugu (తెలుగు)
- Bengali (বাংলা)
- Marathi (मराठी)
- Gujarati (ગુજરાતી)
- Kannada (ಕನ್ನಡ)
- Malayalam (മലയാളം)
- Punjabi (ਪੰਜਾਬੀ)
- Odia (ଓଡ଼ିଆ)
- Assamese (অসমীয়া)
- Urdu (اردو)

## 🎯 Features in Detail

### AI Content Generation
- Extracts key concepts from research papers
- Generates engaging podcast scripts
- Creates slide presentations
- Generates comprehension quizzes
- Translates to multiple languages

### Audio System
- Google Cloud TTS (high quality)
- Browser TTS fallback (always works)
- Language-specific voices
- Adjustable speed and pitch
- Male/Female voice options

### Video Presentations
- 5-7 slides per project
- Smooth animations
- Auto-play audio
- Navigation controls
- Progress indicator

## 🔧 Configuration

### Ollama Models

Recommended models:
- `gemma3:1b` - Fast, good quality (recommended)
- `gemma3:4b` - Better quality, slower
- `llama2:latest` - Alternative option
- `mistral:latest` - Another alternative

Pull models:
```bash
ollama pull gemma3:1b
ollama pull llama2
```

### Environment Variables

**Backend (.env):**
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# AI
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=gemma3:1b

# Optional APIs
GOOGLE_CLOUD_TTS_API_KEY=
GOOGLE_TRANSLATE_API_KEY=
```

## 🐛 Troubleshooting

### Upload fails with "Failed to fetch"
- Check backend is running on port 5000
- Verify: http://localhost:5000/health

### Slides not changing
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Check browser console (F12)

### No audio playing
- Click page first (browser requirement)
- Check mute button
- Try different browser (Chrome recommended)
- Check console for errors

### AI generation fails
- Ensure Ollama is running: `ollama serve`
- Check model is installed: `ollama list`
- Verify backend logs

## 📊 Performance

- PDF processing: 5-10 seconds
- AI generation: 30-60 seconds
- Slide navigation: Instant
- Audio playback: Real-time

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

**Irfan**
- GitHub: [@irfan219-cloud](https://github.com/irfan219-cloud)

## 🙏 Acknowledgments

- Ollama for local AI
- Google Cloud for TTS
- React community
- Open source contributors

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check documentation in `/docs`
- Review troubleshooting guide

## 🗺️ Roadmap

- [ ] Video export functionality
- [ ] Collaborative features
- [ ] Mobile app
- [ ] More AI models
- [ ] Advanced analytics
- [ ] Social sharing

---

**Made with ❤️ for education and accessibility**
