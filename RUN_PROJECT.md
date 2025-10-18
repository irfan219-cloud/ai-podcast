# 🚀 How to Run PaerPodcast

## Quick Start (2 Terminals)

### Terminal 1 - Backend:
```bash
cd backend
node server.js
```

**Expected Output:**
```
✅ Storage initialized
✅ AI services initialized
🚀 PaerPodcast server running on port 5000
🌍 Environment: development
💚 Health check: http://localhost:5000/health
📡 WebSocket ready for real-time updates
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

---

## Access the Application

Once both are running:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/health

---

## Alternative: Use NPM Script (from root)

```bash
npm run dev
```

This will start both frontend and backend concurrently.

---

## Verify It's Working

### 1. Check Backend Health:
Open in browser or use curl:
```bash
curl http://localhost:5000/health
```

Should return:
```json
{
  "status": "healthy",
  "timestamp": "2025-10-04T...",
  "version": "1.0.0",
  "services": {
    "ai": "operational",
    "storage": "operational",
    "websocket": "operational"
  }
}
```

### 2. Check Upload Route:
```bash
curl http://localhost:5000/api/upload/test
```

Should return:
```json
{
  "success": true,
  "message": "Upload route is working",
  "timestamp": "2025-10-04T..."
}
```

### 3. Open Frontend:
Navigate to http://localhost:3000 in your browser

---

## What You'll See

### Backend Terminal:
```
info: ✅ Storage initialized
info: ✅ AI services initialized
info: 🚀 PaerPodcast server running on port 5000
info: 🌍 Environment: development
info: 💚 Health check: http://localhost:5000/health
info: 📡 WebSocket ready for real-time updates
```

### Frontend Terminal:
```
  VITE v5.4.2  ready in 523 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

---

## Test Upload

1. Go to http://localhost:3000
2. Click "Create Your First Podcast"
3. Upload a PDF file
4. Fill in the form:
   - Title: "Test Project"
   - Select difficulty
   - Choose persona
   - Select languages (e.g., Hindi, Tamil)
5. Click "Generate Content"

### Watch Backend Terminal:
You should see:
```
info: Upload request received
info: File: your-paper.pdf
info: Body: { title: 'Test Project', ... }
info: Extracting text from PDF: /path/to/file
info: Text extracted, length: 12345
info: Creating project...
info: Project created: abc-123-... - Test Project
info: Starting background processing for project abc-123-...
info: Project abc-123-...: Updating progress to 20%
info: Project abc-123-...: Generating script...
info: Project abc-123-...: Script generated, length: 1500
info: Project abc-123-...: Generating quiz...
info: Project abc-123-...: Quiz generated, questions: 5
info: Project abc-123-...: Generating slides...
info: Project abc-123-...: Slides generated, count: 5
info: Project abc-123-...: Marking as completed
info: ✅ Project abc-123-... completed successfully
```

---

## Troubleshooting

### Port Already in Use

**Backend (5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

**Frontend (3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Dependencies Missing

```bash
# Root
npm install

# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

### Directories Missing

```bash
# Windows PowerShell
New-Item -ItemType Directory -Force -Path backend\data,backend\uploads,backend\storage,backend\logs

# Mac/Linux
mkdir -p backend/data backend/uploads backend/storage backend/logs
```

---

## Stop the Project

Press `Ctrl+C` in both terminal windows.

---

## Quick Commands Reference

```bash
# Start backend
cd backend && node server.js

# Start frontend
cd frontend && npm run dev

# Start both (from root)
npm run dev

# Test backend
curl http://localhost:5000/health

# Test upload route
curl http://localhost:5000/api/upload/test

# View logs
tail -f backend/logs/combined.log

# View projects
cat backend/data/projects.json
```

---

## Success Indicators

✅ Backend shows "🚀 PaerPodcast server running on port 5000"
✅ Frontend shows "➜  Local:   http://localhost:3000/"
✅ Health check returns `{"status":"healthy"}`
✅ Upload test returns `{"success":true}`
✅ Homepage loads at http://localhost:3000
✅ No errors in either terminal

---

**You're ready to go! Start both terminals and begin creating!** 🎉

