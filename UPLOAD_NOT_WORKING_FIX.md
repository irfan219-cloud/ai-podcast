# 🔧 Upload Not Working - Complete Fix Guide

## ⚠️ Problem: Backend is NOT Running

The upload isn't working because **the backend server is not running**.

---

## ✅ SOLUTION: Start the Backend Server

### Step 1: Open a Terminal

Open a **new terminal/command prompt** in your project folder.

### Step 2: Navigate to Backend

```bash
cd backend
```

### Step 3: Start the Server

```bash
node server.js
```

### Step 4: Wait for Success Message

You should see:
```
✅ Storage initialized
✅ AI services initialized
🚀 PaerPodcast server running on port 5000
🌍 Environment: development
💚 Health check: http://localhost:5000/health
📡 WebSocket ready for real-time updates
```

### Step 5: Keep Terminal Open

**⚠️ IMPORTANT: Don't close this terminal!** Keep it running.

---

## 🧪 Test If It's Working

Open a **second terminal** and run:

```bash
curl http://localhost:5000/health
```

Should return:
```json
{"status":"healthy","timestamp":"...","version":"1.0.0"}
```

Test upload endpoint:
```bash
curl http://localhost:5000/api/upload/test
```

Should return:
```json
{"success":true,"message":"Upload route is working"}
```

---

## 🎯 Complete Startup Process

You need **2 terminals running at the same time**:

### Terminal 1 - Backend:
```bash
cd backend
node server.js
```
**Keep this open!**

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```
**Keep this open too!**

### Browser:
Open: **http://localhost:3000**

---

## 🪟 Windows Quick Method

### Option 1: Use Batch Files

1. **Double-click:** `1-start-backend.bat`
   - Wait for "server running on port 5000"
   - **Keep window open**

2. **Double-click:** `2-start-frontend.bat`
   - Wait for "Local: http://localhost:3000"
   - **Keep window open**

3. **Open browser:** http://localhost:3000

### Option 2: Auto-Start

**Double-click:** `START_PROJECT.bat`
- Opens both terminals automatically
- Wait a few seconds
- Open browser: http://localhost:3000

---

## 🔍 Debugging Upload Issues

### Issue 1: "Failed to fetch" or "Network Error"

**Cause:** Backend not running

**Fix:**
```bash
cd backend
node server.js
```

### Issue 2: Upload button does nothing

**Check:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error messages
4. Go to Network tab
5. Try uploading again
6. Check if request to `/api/upload` appears

**Common errors:**
- "Failed to fetch" → Backend not running
- "CORS error" → Frontend not on port 3000
- "400 Bad Request" → Missing form fields

### Issue 3: Upload succeeds but nothing happens

**Check backend terminal for:**
```
Upload request received
File: your-file.pdf
Extracting text from PDF...
Creating project...
Project created: abc-123
Starting background processing...
```

If you don't see these logs, the backend isn't receiving the request.

### Issue 4: Processing never completes

**Check backend terminal for errors:**
```
❌ Processing error for project abc-123: ...
```

**Common causes:**
- PDF parsing error
- AI service error
- Missing directories

**Fix:**
```bash
# Create required directories
mkdir backend\data backend\uploads backend\storage backend\logs
```

---

## 📋 Pre-Upload Checklist

Before trying to upload, verify:

- [ ] Backend terminal is open and shows "server running on port 5000"
- [ ] Frontend terminal is open and shows "Local: http://localhost:3000"
- [ ] Browser is at http://localhost:3000
- [ ] You can see the homepage
- [ ] Backend health check works: `curl http://localhost:5000/health`
- [ ] Upload test works: `curl http://localhost:5000/api/upload/test`

---

## 🎬 Step-by-Step Upload Test

### 1. Start Backend
```bash
cd backend
node server.js
```
Wait for success message.

### 2. Start Frontend
```bash
cd frontend
npm run dev
```
Wait for success message.

### 3. Open Browser
Go to: http://localhost:3000

### 4. Navigate to Create
Click "Create Your First Podcast"

### 5. Upload PDF
- Drag and drop a PDF file
- Or click to browse and select

### 6. Fill Form
- **Title:** "Test Project"
- **Difficulty:** Intermediate
- **Persona:** Professor
- **Languages:** Select Hindi and Tamil

### 7. Generate
Click "Generate Content"

### 8. Watch Backend Terminal
You should see:
```
info: Upload request received
info: File: test.pdf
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

### 9. Check Dashboard
- You'll be redirected to dashboard
- Project should appear with "processing" status
- After 30-60 seconds, status changes to "completed"

---

## 🚨 Common Errors & Solutions

### Error: "Cannot find module"

**Fix:**
```bash
cd backend
npm install
```

### Error: "Port 5000 already in use"

**Fix:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Error: "ENOENT: no such file or directory"

**Fix:**
```bash
# Windows PowerShell
New-Item -ItemType Directory -Force -Path backend\data,backend\uploads,backend\storage,backend\logs

# Mac/Linux
mkdir -p backend/data backend/uploads backend/storage backend/logs
```

### Error: "node is not recognized"

**Fix:** Install Node.js from https://nodejs.org/

---

## 📊 What Should Happen

### When Upload Works:

1. **Frontend:**
   - Shows loading toast: "Uploading and processing your paper..."
   - Console logs upload details
   - Shows success toast: "Project created! Processing in background..."
   - Redirects to dashboard after 1 second

2. **Backend:**
   - Logs upload request with file details
   - Extracts text from PDF
   - Creates project in database
   - Starts background processing
   - Generates script, quiz, and slides
   - Marks project as completed
   - Shows: "✅ Project abc-123 completed successfully"

3. **Dashboard:**
   - Shows new project card
   - Status: "processing" (orange badge)
   - After 30-60 seconds: Status changes to "completed" (green badge)
   - Can click "View" to see the project

---

## 🔍 Advanced Debugging

### Check Backend Logs:

```bash
# Error logs
cat backend/logs/error.log

# All logs
cat backend/logs/combined.log

# Watch logs in real-time
tail -f backend/logs/combined.log
```

### Check Project Data:

```bash
# View all projects
cat backend/data/projects.json

# Pretty print (if you have Python)
cat backend/data/projects.json | python -m json.tool
```

### Test Upload with cURL:

```bash
curl -X POST http://localhost:5000/api/upload \
  -F "file=@/path/to/your/paper.pdf" \
  -F "title=Test Project" \
  -F "description=Test description" \
  -F "difficulty=intermediate" \
  -F "persona=professor" \
  -F 'languages=["hi","ta"]'
```

---

## ✅ Success Indicators

When everything works:

✅ Backend terminal shows "server running on port 5000"
✅ Frontend terminal shows "Local: http://localhost:3000"
✅ Health check returns `{"status":"healthy"}`
✅ Upload test returns `{"success":true}`
✅ Browser shows homepage without errors
✅ Upload shows loading toast
✅ Backend logs show processing steps
✅ Project appears in dashboard
✅ Status changes from "processing" to "completed"

---

## 🆘 Still Not Working?

### Collect Debug Info:

1. **Backend terminal output** (copy all text)
2. **Browser console** (F12 → Console tab, copy errors)
3. **Network tab** (F12 → Network → /api/upload request details)
4. **Backend logs:**
   ```bash
   cat backend/logs/error.log
   ```
5. **Project data:**
   ```bash
   cat backend/data/projects.json
   ```

### Then Check:

- **UPLOAD_NOT_GENERATING.md** - Upload troubleshooting
- **DEBUG_UPLOAD.md** - Detailed debugging
- **TROUBLESHOOTING.md** - General issues
- **FIX_CONNECTION_REFUSED.md** - Connection issues

---

## 🎯 Quick Fix Summary

1. **Start backend:** `cd backend && node server.js`
2. **Start frontend:** `cd frontend && npm run dev`
3. **Test backend:** `curl http://localhost:5000/health`
4. **Open browser:** http://localhost:3000
5. **Try upload again**

---

**The most common issue is forgetting to start the backend server. Make sure it's running before trying to upload!**

---

*Last Updated: October 4, 2025*
*Status: Complete debugging guide* 🔍
