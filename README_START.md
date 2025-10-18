# 🚀 START HERE - Run Your Project

## 🎯 Easiest Way (Windows)

### Option 1: Automatic (Opens 2 Windows)
Double-click: **`START_PROJECT.bat`**

This will automatically:
1. Open Backend terminal (green)
2. Open Frontend terminal (blue)
3. Start both servers

### Option 2: Manual (2 Separate Windows)
1. Double-click: **`1-start-backend.bat`** (wait for it to start)
2. Double-click: **`2-start-frontend.bat`**

---

## 🖥️ Manual Start (Any OS)

### Terminal 1 - Backend:
```bash
cd backend
node server.js
```

Wait for:
```
✅ Storage initialized
✅ AI services initialized
🚀 PaerPodcast server running on port 5000
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

Wait for:
```
➜  Local:   http://localhost:3000/
```

---

## 🌐 Access Your App

Once both are running, open your browser:

**http://localhost:3000**

---

## ✅ Verify It's Working

### Quick Test:
```bash
# Test backend
curl http://localhost:5000/health

# Test upload route
curl http://localhost:5000/api/upload/test
```

Both should return success messages.

---

## 🎨 What You'll See

### Homepage
- Clean, modern design
- Purple/pink gradient theme
- "Create Your First Podcast" button

### Create Project
- Upload PDF (drag & drop)
- Select languages
- Choose difficulty & persona
- Generate content

### Dashboard
- View all projects
- Filter by status
- Search projects
- Track progress

### Impact Dashboard
- Environmental metrics
- Language statistics
- Learning hours
- CO2 saved

---

## 🧪 Test Upload

1. Go to http://localhost:3000
2. Click "Create Your First Podcast"
3. Upload any PDF file
4. Fill in:
   - Title: "Test Project"
   - Difficulty: Intermediate
   - Persona: Professor
   - Languages: Hindi, Tamil
5. Click "Generate Content"

### Watch Backend Terminal:
You'll see detailed logs of the processing:
```
Upload request received
File: test.pdf
Extracting text from PDF...
Creating project...
Project created: abc-123
Starting background processing...
Generating script...
Generating quiz...
Generating slides...
✅ Project completed successfully
```

### In Browser:
- Loading toast appears
- Success message shows
- Redirects to dashboard
- Project appears with "processing" status
- After 30-60 seconds, status changes to "completed"

---

## 🔍 Debugging

If something doesn't work:

### 1. Check Backend Terminal
Look for error messages or missing logs

### 2. Check Browser Console
Press F12 → Console tab

### 3. Check Network Tab
Press F12 → Network tab → Look for failed requests

### 4. Read Debug Guides
- **UPLOAD_NOT_GENERATING.md** - Upload issues
- **DEBUG_UPLOAD.md** - Detailed debugging
- **TROUBLESHOOTING.md** - General issues

---

## 🛑 Stop the Project

Press `Ctrl+C` in both terminal windows

Or close the terminal windows if using batch files

---

## 📁 Project Structure

```
paerpodcast/
├── backend/              # Node.js server
│   ├── server.js        # Main server file
│   ├── routes/          # API routes
│   ├── services/        # AI services
│   ├── models/          # Data models
│   └── utils/           # Utilities
├── frontend/            # React app
│   ├── src/
│   │   ├── pages/      # Page components
│   │   └── components/ # Reusable components
│   └── index.html
└── *.bat               # Windows startup scripts
```

---

## 🎯 Quick Commands

```bash
# Start backend
cd backend && node server.js

# Start frontend  
cd frontend && npm run dev

# Test health
curl http://localhost:5000/health

# View logs
tail -f backend/logs/combined.log

# View projects
cat backend/data/projects.json
```

---

## 🚨 Common Issues

### "Port already in use"
Kill the process using that port:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### "Cannot find module"
Install dependencies:
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### "ENOENT: no such file or directory"
Create directories:
```bash
mkdir backend\data backend\uploads backend\storage backend\logs
```

---

## 📚 Documentation

- **RUN_PROJECT.md** - Detailed run instructions
- **README.md** - Complete project documentation
- **START_HERE.md** - Quick start guide
- **HACKATHON_ROADMAP.md** - Pitch and strategy
- **TROUBLESHOOTING.md** - Fix common issues

---

## ✨ Features to Try

1. **Upload PDF** - Transform research papers
2. **Multi-language** - Generate in 12+ languages
3. **Interactive Quiz** - Test comprehension
4. **Video Player** - Watch presentations
5. **Language Switch** - Change language in real-time
6. **Impact Dashboard** - Track environmental impact
7. **Download** - Export content offline

---

## 🏆 Demo Ready

Your project is ready for:
- ✅ Hackathon presentation
- ✅ Live demo
- ✅ Feature showcase
- ✅ Impact demonstration

---

## 🎉 You're All Set!

**Just run the batch files or use the terminal commands above.**

**Then open http://localhost:3000 and start creating!**

---

*Need help? Check the documentation files or watch the terminal logs for detailed information.*

