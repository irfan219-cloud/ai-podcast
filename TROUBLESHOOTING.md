# 🔧 Troubleshooting Guide - PaerPodcast

## Upload Failed Issues

### Issue: "Upload failed" or "Failed to upload file"

#### Quick Fixes:

1. **Check Backend is Running**
   ```bash
   # Test backend health
   curl http://localhost:5000/health
   # Or open in browser: http://localhost:5000/health
   ```
   
   Expected response:
   ```json
   {
     "status": "healthy",
     "timestamp": "...",
     "version": "1.0.0"
   }
   ```

2. **Check File Requirements**
   - ✅ File must be PDF format
   - ✅ File size must be under 50MB
   - ✅ File must not be corrupted

3. **Check Browser Console**
   - Open Developer Tools (F12)
   - Go to Console tab
   - Look for error messages
   - Check Network tab for failed requests

4. **Check Backend Logs**
   - Look at the terminal where backend is running
   - Check `backend/logs/error.log` for errors
   - Check `backend/logs/combined.log` for all logs

---

## Common Error Messages

### "No file uploaded"
**Cause:** File not properly attached to request

**Fix:**
- Make sure you selected a file
- Try drag-and-drop instead of file picker
- Refresh the page and try again

### "Only PDF files are allowed"
**Cause:** Wrong file type

**Fix:**
- Ensure file has `.pdf` extension
- Convert other formats to PDF first
- Don't rename non-PDF files to .pdf

### "Title and languages are required"
**Cause:** Missing required fields

**Fix:**
- Enter a project title
- Select at least one language
- Fill all required fields before submitting

### "Failed to fetch" or "Network Error"
**Cause:** Backend not reachable

**Fix:**
```bash
# 1. Check if backend is running
curl http://localhost:5000/health

# 2. If not running, start it
cd backend
node server.js

# 3. Check if port 5000 is available
netstat -ano | findstr :5000  # Windows
lsof -i :5000                  # Mac/Linux
```

### "CORS Error"
**Cause:** Frontend not on expected port

**Fix:**
- Ensure frontend runs on port 3000
- Check `frontend/vite.config.js`
- Restart frontend if you changed ports

---

## Step-by-Step Debugging

### 1. Verify Backend Setup

```bash
# Navigate to backend
cd backend

# Check if all dependencies are installed
npm list

# If missing, install
npm install

# Start backend
node server.js
```

Expected output:
```
✅ Storage initialized
✅ AI services initialized
🚀 PaerPodcast server running on port 5000
🌍 Environment: development
💚 Health check: http://localhost:5000/health
📡 WebSocket ready for real-time updates
```

### 2. Verify Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Check if all dependencies are installed
npm list

# If missing, install
npm install

# Start frontend
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 3. Test Upload Endpoint

```bash
# From project root
node test-upload.js
```

This will test if the upload endpoint is accessible.

### 4. Test with Sample PDF

1. Create a simple test PDF or use any research paper
2. Go to http://localhost:3000/create
3. Upload the PDF
4. Fill in the form
5. Click "Generate Content"
6. Watch the backend terminal for logs

---

## Port Conflicts

### Backend Port (5000) Already in Use

**Option 1: Change Port**

Edit `backend/.env`:
```env
PORT=5001
```

Then update frontend to use new port:
Edit `frontend/src/pages/CreateProject.jsx` and `frontend/src/pages/ProjectDashboard.jsx`:
```javascript
// Change from:
const response = await fetch('http://localhost:5000/api/upload', ...

// To:
const response = await fetch('http://localhost:5001/api/upload', ...
```

**Option 2: Kill Process Using Port**

Windows:
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Mac/Linux:
```bash
lsof -i :5000
kill -9 <PID>
```

### Frontend Port (3000) Already in Use

Edit `frontend/vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3001  // Change to any available port
  }
})
```

---

## File System Issues

### "ENOENT: no such file or directory"

**Cause:** Required directories don't exist

**Fix:**
```bash
# Create required directories
mkdir backend/data
mkdir backend/uploads
mkdir backend/storage
mkdir backend/logs
```

Or use PowerShell:
```powershell
New-Item -ItemType Directory -Force -Path backend/data,backend/uploads,backend/storage,backend/logs
```

### "EACCES: permission denied"

**Cause:** No write permissions

**Fix:**
```bash
# Windows (run as Administrator)
icacls backend /grant Users:F /T

# Mac/Linux
chmod -R 755 backend
```

---

## Module/Dependency Issues

### "Cannot find module"

**Fix:**
```bash
# Clean install all dependencies
rm -rf node_modules package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json
rm -rf backend/node_modules backend/package-lock.json

npm install
cd frontend && npm install
cd ../backend && npm install
```

### "ERR_MODULE_NOT_FOUND"

**Cause:** Missing `.js` extension in imports

**Fix:** All imports in backend should have `.js` extension:
```javascript
// Correct
import logger from './utils/logger.js';

// Wrong
import logger from './utils/logger';
```

---

## Database/Storage Issues

### Projects Not Saving

**Check:**
1. `backend/data/projects.json` exists
2. Backend has write permissions
3. No JSON syntax errors in file

**Fix:**
```bash
# Backup existing data
cp backend/data/projects.json backend/data/projects.backup.json

# Reset if corrupted
echo "[]" > backend/data/projects.json
```

---

## OpenAI API Issues

### "OpenAI API Error"

**Note:** The app works without OpenAI API key using mock data.

**To use real OpenAI:**
1. Get API key from https://platform.openai.com/
2. Add to `backend/.env`:
   ```env
   OPENAI_API_KEY=sk-...your-key-here
   ```
3. Restart backend

---

## Browser Issues

### Upload Button Not Working

**Try:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Try different browser (Chrome, Firefox, Edge)
3. Disable browser extensions
4. Check browser console for errors (F12)

### Page Not Loading

**Check:**
1. Frontend is running on port 3000
2. No JavaScript errors in console
3. Network tab shows successful requests

---

## Performance Issues

### Upload Taking Too Long

**Normal:** Processing can take 30-60 seconds for:
- PDF text extraction
- AI script generation
- Quiz generation
- Slide generation

**If stuck:**
1. Check backend logs for errors
2. Verify OpenAI API key (if using)
3. Check file size (large PDFs take longer)

### High Memory Usage

**Fix:**
- Limit concurrent uploads
- Restart backend periodically
- Use smaller PDF files for testing

---

## Testing Checklist

Before reporting an issue, verify:

- [ ] Backend is running (`http://localhost:5000/health` returns healthy)
- [ ] Frontend is running (`http://localhost:3000` loads)
- [ ] All dependencies installed (`npm install` in root, frontend, backend)
- [ ] Required directories exist (data, uploads, storage, logs)
- [ ] File is valid PDF under 50MB
- [ ] All required form fields filled
- [ ] No CORS errors in browser console
- [ ] No errors in backend terminal
- [ ] Ports 3000 and 5000 are available

---

## Still Having Issues?

### Collect Debug Information:

1. **Backend Health:**
   ```bash
   curl http://localhost:5000/health
   ```

2. **Backend Logs:**
   ```bash
   cat backend/logs/error.log
   ```

3. **Browser Console:**
   - Open DevTools (F12)
   - Copy any error messages

4. **Network Tab:**
   - Check failed requests
   - Copy request/response details

5. **System Info:**
   - OS version
   - Node.js version (`node --version`)
   - NPM version (`npm --version`)

### Quick Reset:

```bash
# Stop all processes (Ctrl+C in terminals)

# Clean everything
rm -rf node_modules frontend/node_modules backend/node_modules
rm -rf backend/data backend/uploads backend/logs

# Reinstall
npm install
cd frontend && npm install
cd ../backend && npm install

# Recreate directories
mkdir backend/data backend/uploads backend/storage backend/logs

# Start fresh
npm run dev
```

---

## Success Indicators

When everything works correctly:

✅ Backend shows: "🚀 PaerPodcast server running on port 5000"
✅ Frontend shows: "➜  Local:   http://localhost:3000/"
✅ Health check returns: `{"status":"healthy"}`
✅ Upload shows progress indicator
✅ Project appears in dashboard
✅ Status changes from "processing" to "completed"

---

**Need more help? Check:**
- README.md - Full documentation
- START_HERE.md - Quick start guide
- FINAL_SETUP.md - Detailed setup
- STATUS.md - Project status

---

*Last Updated: 2025*
