# 🎧 PAERPODCAST - AI-Powered Research-to-Multimedia Platform

> Transform research papers into engaging multilingual podcasts, videos, and interactive quizzes in minutes!

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)

## 🏆 Hackathon-Winning Features

- 🤖 **AI-Powered Content Generation** - GPT-4 creates engaging teacher-student dialogues
- 🌍 **12+ Indian Languages** - Hindi, Tamil, Telugu, Bengali, and more
- 🎥 **Auto-Video Generation** - Synchronized slides with narration
- 🧠 **Interactive Quizzes** - AI-generated questions with instant feedback
- 🌐 **Live Language Switching** - Change languages without re-processing
- 📊 **Impact Dashboard** - Track environmental and social impact
- 📦 **Offline Bundles** - Download complete packages
- 🎬 **Social Clip Generator** - Create shareable content

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- OpenAI API key (optional for full AI features)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd paerpodcast
```

2. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..
```

3. **Configure environment variables**
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your API keys
# OPENAI_API_KEY=your_key_here (optional)
```

4. **Run the application**

**Option 1: Run both servers with one command**
```bash
npm run dev
```

**Option 2: Run servers separately**

Terminal 1 - Backend:
```bash
cd backend
node server.js
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

5. **Open your browser**
```
Frontend: http://localhost:3000
Backend API: http://localhost:5000
```

## 📁 Project Structure

```
paerpodcast/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   └── Navbar.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── CreateProject.jsx
│   │   │   ├── ProjectDashboard.jsx
│   │   │   ├── ProjectView.jsx
│   │   │   └── ImpactDashboard.jsx
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   ├── App.css          # Styles
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                  # Node.js backend
│   ├── models/              # Data models
│   │   └── Project.js
│   ├── routes/              # API routes
│   │   ├── upload.js
│   │   ├── projects.js
│   │   ├── ai.js
│   │   └── analytics.js
│   ├── services/            # Business logic
│   │   └── aiService.js
│   ├── utils/               # Utilities
│   │   ├── logger.js
│   │   └── storage.js
│   ├── server.js            # Server entry point
│   └── package.json
│
├── storage/                 # File storage
│   ├── uploads/            # Uploaded PDFs
│   └── projects/           # Generated content
│
├── logs/                   # Application logs
├── .env                    # Environment variables
├── .env.example            # Example env file
├── package.json            # Root package.json
├── HACKATHON_ROADMAP.md    # Complete roadmap
└── README.md               # This file
```

## 🎨 Features Overview

### 1. 📄 Smart Paper Processing
- Drag-and-drop PDF upload
- Automatic text extraction
- AI-powered content analysis
- Structure recognition

### 2. 🎙️ Multilingual Audio Generation
- **12+ Indian Languages:**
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

- Natural-sounding AI voices
- Teacher-student dialogue format
- Multiple difficulty levels

### 3. 🎥 Video Presentation Generator
- Auto-generated slides
- Synchronized narration
- Professional templates
- Smooth transitions

### 4. 🧠 Interactive Quiz System
- AI-generated questions
- Multiple choice format
- Instant feedback
- Detailed explanations
- Score tracking

### 5. 🌐 Live Language Switching
- Switch languages instantly
- No re-processing needed
- Maintains video sync
- Seamless experience

### 6. 📊 Impact Dashboard
- Languages served
- Papers transformed
- Environmental impact
- CO₂ reduction tracking
- Learning hours
- User reach statistics

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing
- **React Hot Toast** - Notifications
- **Socket.IO Client** - Real-time updates

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.IO** - WebSocket server
- **Multer** - File upload handling
- **Winston** - Logging
- **PDF-Parse** - PDF text extraction

### AI Services
- **OpenAI GPT-4** - Script generation
- **OpenAI TTS** - Voice synthesis
- **OpenAI Whisper** - Transcription (future)

## 📖 API Documentation

### Projects API

#### Create Project
```http
POST /api/projects
Content-Type: application/json

{
  "title": "Machine Learning in Healthcare",
  "description": "Research paper analysis",
  "difficulty": "intermediate",
  "languages": ["hi", "ta", "te"],
  "filePath": "/path/to/uploaded/file.pdf"
}
```

#### Get All Projects
```http
GET /api/projects
```

#### Get Single Project
```http
GET /api/projects/:id
```

### Upload API

#### Upload PDF
```http
POST /api/upload
Content-Type: multipart/form-data

file: <PDF file>
```

### Analytics API

#### Get Analytics
```http
GET /api/analytics
```

### AI API

#### Generate Script
```http
POST /api/ai/generate-script
Content-Type: application/json

{
  "paperContent": "Research paper text...",
  "language": "hi",
  "difficulty": "intermediate"
}
```

#### Generate Quiz
```http
POST /api/ai/generate-quiz
Content-Type: application/json

{
  "script": "Generated script...",
  "language": "hi",
  "count": 5
}
```

## 🎯 Usage Guide

### Creating Your First Project

1. **Navigate to Create Page**
   - Click "Create" in the navigation
   - Or click "Start Creating Free" on homepage

2. **Upload Research Paper**
   - Drag and drop PDF file
   - Or click to browse
   - Maximum file size: 50MB

3. **Configure Project**
   - Enter project title
   - Add description (optional)
   - Select difficulty level
   - Choose target languages

4. **Generate Content**
   - Click "Generate AI Content"
   - Watch real-time progress
   - Wait for completion (2-5 minutes)

5. **View & Download**
   - Navigate to Dashboard
   - Click on completed project
   - Play video/audio
   - Take interactive quiz
   - Download all formats

## 🌟 Key Highlights

### For Hackathon Judges

✅ **Innovation** - First platform with 12+ Indian languages
✅ **Impact** - Democratizing education for 1.4B+ Indians
✅ **Technical Excellence** - Complex AI pipeline working smoothly
✅ **Design** - Professional, modern UI/UX
✅ **Functionality** - Working demo with real features
✅ **Scalability** - Cloud-ready architecture
✅ **Social Good** - Environmental + Educational impact

### Unique Selling Points

1. **Only platform with 12+ Indian languages**
2. **AI-generated teacher-student dialogues**
3. **Live language switching without re-processing**
4. **Auto-video generation with slides**
5. **Interactive quiz generation**
6. **Impact tracking for sustainability**
7. **Complete offline bundles**

## 📊 Impact Metrics

- 🌍 **12+ Languages** supported
- 📚 **100% Automated** content generation
- ⚡ **5 minutes** average processing time
- 🌱 **Zero paper** waste
- 📈 **10x faster** than manual creation

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for GPT-4 and TTS APIs
- React and Vite teams
- Tailwind CSS team
- Framer Motion team
- All open-source contributors

## 📧 Contact

For questions, feedback, or support:
- Email: support@paerpodcast.com
- Twitter: @paerpodcast
- GitHub Issues: [Create an issue](https://github.com/yourusername/paerpodcast/issues)

## 🎤 Hackathon Pitch

**"We're democratizing education for 1.4 billion Indians. Upload any research paper, and in 5 minutes, get podcasts in 12 languages, video presentations, and interactive quizzes - all AI-generated. We've made knowledge accessible, engaging, and impactful."**

---

**Built with ❤️ for democratizing knowledge**

🏆 **Ready to win your hackathon!** 🚀
