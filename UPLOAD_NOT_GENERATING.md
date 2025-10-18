# 🔧 Upload Not Generating - Troubleshooting Guide

## What I've Added

### 1. Enhanced Logging ✅
Added detailed console logs throughout the upload process to help identify where it's failing:

**Backend (upload.js):**
- Logs when request is received
- Logs file details
- Logs each processing step
- Logs completion or errors

**Frontend (CreateProject.jsx):**
- Logs upload start
- Logs request details
- Logs response
- Shows loading toast

### 2. Test Endpoint ✅
Added `/api/upload/test` endpoint to verify the route is working

### 3. Debug Tools ✅
Created:
- `DEBUG_UPLOAD.md` - Comprehensive debugging guide
- `start-with-debug.bat` - Quick debug script

---

## How to Debug

### Step 1: Start Backend with Logs

```bash
cd backend
node server.js
```

**Watch for:**
```
✅ Storage initialized
✅ AI services initialized
🚀 PaerPodcast server running on port 5000
💚 Health check: http://localhost:5000/health
```

### Step 2: Test Backend

```bash
# Test health
curl http://localhost:5000/health

# Test upload route
curl http://localhost:5000/api/upload/test
```

Both should return success responses.

### Step 3: Start Frontend

```bash
cd frontend
npm run dev
```

Open http://localhost:3000

### Step 4: Try Upload with DevTools Open

1. Open browser DevTools (F12)
2. Go to Console tab
3. Go to Network tab
4. Upload a PDF
5. Watch the logs!

---

## What to Look For

### In Backend Terminal:

**Good signs:**
```
Upload request received
File: your-paper.pdf
Body: { title: '...', languages: '["hi","ta"]', ... }
Extracting text from PDF: ...
Text extracted, length: 12345
Creating project...
Project created: abc-123 - Your Title
Starting background processing for project abc-123
Project abc-123: Updating progress to 20%
Project abc-123: Generating script...
Project abc-123: Script generated, length: 1500
...
✅ Project abc-123 completed successfully
```

**Bad signs:**
```
❌ Upload error: ...
❌ Processing error for project abc-123: ...
```

### In Browser Console:

**Good signs:**
```
Starting upload... {file: "paper.pdf", title: "Test", languages: ["hi", "ta"]}
Sending request to backend...
Response status: 200
Response data: {success: true, projectId: "abc-123", ...}
Navigating to dashboard...
```

**Bad signs:**
```
Failed to fetch
Network error
Response status: 400/500
```

### In Browser Network Tab:

**Check the `/api/upload` request:**
- Status should be 200
- Response should have `success: true`
- Request should include file and form data

---

## Common Problems

### Problem 1: Backend Not Running

**Symptoms:**
- "Failed to fetch" error
- Network error in console
- Can't access http://localhost:5000/health

**Fix:**
```bash
cd backend
node server.js
```

### Problem 2: Upload Succeeds but No Processing

**Symptoms:**
- Project appears in dashboard
- Status stays "processing"
- Never completes

**Check:**
1. Backend terminal for errors
2. Backend logs: `cat backend/logs/error.log`
3. Project data: `cat backend/data/projects.json`

**Common causes:**
- PDF parsing error
- AI service error
- Missing directories

**Fix:**
```bash
# Ensure directories exist
mkdir -p backend/data backend/uploads backend/storage backend/logs

# Check logs
tail -f backend/logs/combined.log
```

### Problem 3: Processing Fails

**Symptoms:**
- Backend shows error logs
- Project status becomes "failed"

**Check backend logs for:**
- PDF parsing errors
- AI service errors
- File system errors

**Fix:**
- Ensure PDF is valid
- Check file permissions
- Verify directories exist

### Problem 4: CORS Error

**Symptoms:**
- "CORS policy" error in console
- Request blocked

**Fix:**
- Ensure frontend is on port 3000
- Ensure backend CORS is configured (already done)
- Restart both servers

---

## Quick Tests

### Test 1: Backend Health
```bash
curl http://localhost:5000/health
```
Expected: `{"status":"healthy",...}`

### Test 2: Upload Route
```bash
curl http://localhost:5000/api/upload/test
```
Expected: `{"success":true,"message":"Upload route is working",...}`

### Test 3: Manual Upload
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "file=@/path/to/test.pdf" \
  -F "title=Test" \
  -F "difficulty=intermediate" \
  -F "persona=professor" \
  -F 'languages=["hi"]'
```
Expected: `{"success":true,"projectId":"...","message":"Project created and processing started"}`

---

## What Happens During Upload

### 1. Frontend (CreateProject.jsx)
```
User clicks "Generate Content"
  ↓
Validate file and form
  ↓
Create FormData with file + fields
  ↓
POST to http://localhost:5000/api/upload
  ↓
Wait for response
  ↓
Navigate to dashboard
```

### 2. Backend (upload.js)
```
Receive POST request
  ↓
Validate file and fields
  ↓
Extract text from PDF
  ↓
Create project in database
  ↓
Start background processing
  ↓
Return success response
```

### 3. Background Processing
```
Update progress to 20%
  ↓
Generate script (AI)
  ↓
Update progress to 40%
  ↓
Generate quiz (AI)
  ↓
Update progress to 60%
  ↓
Generate slides (AI)
  ↓
Update progress to 80%
  ↓
Mark as completed (100%)
```

---

## Debugging Checklist

Before asking for help, verify:

- [ ] Backend is running (`node server.js` in backend directory)
- [ ] Frontend is running (`npm run dev` in frontend directory)
- [ ] Health check works (`curl http://localhost:5000/health`)
- [ ] Upload test works (`curl http://localhost:5000/api/upload/test`)
- [ ] Directories exist (data, uploads, storage, logs)
- [ ] PDF file is valid (not corrupted)
- [ ] All form fields are filled
- [ ] Browser console shows no errors
- [ ] Backend terminal shows logs
- [ ] No CORS errors

---

## Get Detailed Logs

### Backend Logs:
```bash
# Error logs
cat backend/logs/error.log

# All logs
cat backend/logs/combined.log

# Watch logs in real-time
tail -f backend/logs/combined.log
```

### Project Data:
```bash
# View all projects
cat backend/data/projects.json

# Pretty print
cat backend/data/projects.json | python -m json.tool
```

---

## Reset Everything

If nothing works, try a clean reset:

```bash
# Stop all processes (Ctrl+C in terminals)

# Clean data
rm -rf backend/data backend/uploads backend/logs
mkdir -p backend/data backend/uploads backend/storage backend/logs

# Reinstall dependencies (if needed)
cd backend && npm install
cd ../frontend && npm install

# Start fresh
# Terminal 1:
cd backend && node server.js

# Terminal 2:
cd frontend && npm run dev
```

---

## Expected Behavior

### When Upload Works:

1. **Frontend:**
   - Shows loading toast
   - Console logs upload details
   - Navigates to dashboard after 1 second
   - Shows success toast

2. **Backend:**
   - Logs upload request
   - Logs file details
   - Logs processing steps
   - Shows completion message

3. **Dashboard:**
   - Shows new project
   - Status is "processing" initially
   - Status changes to "completed" after 30-60 seconds

---

## Still Not Working?

### Collect This Info:

1. **Backend terminal output** (copy all logs)
2. **Browser console output** (F12 → Console tab)
3. **Network tab** (F12 → Network → /api/upload request details)
4. **Backend logs:**
   ```bash
   cat backend/logs/error.log
   cat backend/logs/combined.log
   ```
5. **Project data:**
   ```bash
   cat backend/data/projects.json
   ```

### Then Check:

- **DEBUG_UPLOAD.md** - Detailed debugging guide
- **TROUBLESHOOTING.md** - General troubleshooting
- **START_HERE.md** - Setup guide

---

## Quick Fix Commands

```bash
# Ensure directories exist
mkdir -p backend/data backend/uploads backend/storage backend/logs

# Test backend
curl http://localhost:5000/health
curl http://localhost:5000/api/upload/test

# View logs
tail -f backend/logs/combined.log

# View projects
cat backend/data/projects.json

# Restart everything
# Ctrl+C in both terminals, then:
cd backend && node server.js
cd frontend && npm run dev
```

---

**The upload system is now fully instrumented with logging. Start the backend and try uploading - you'll see exactly what's happening at each step!**

---

*Last Updated: October 4, 2025*
*All debugging tools in place* 🔍
