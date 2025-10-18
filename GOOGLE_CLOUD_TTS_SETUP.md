# 🎯 Google Cloud Text-to-Speech Setup Guide

## Step 1: Create Google Cloud Account & Get API Key

### **1.1 Sign Up for Google Cloud**
1. Go to: https://console.cloud.google.com/
2. Click **"Get started for free"**
3. Sign in with your Google account
4. **You get $300 free credits!** (No charges for 90 days)

### **1.2 Create a New Project**
1. Click **"Select a project"** at the top
2. Click **"New Project"**
3. Name it: **"PaerPodcast"**
4. Click **"Create"**

### **1.3 Enable Text-to-Speech API**
1. Go to: https://console.cloud.google.com/apis/library
2. Search for: **"Cloud Text-to-Speech API"**
3. Click on it
4. Click **"Enable"**
5. Wait for it to enable (takes a few seconds)

### **1.4 Create API Key**
1. Go to: https://console.cloud.google.com/apis/credentials
2. Click **"Create Credentials"** → **"API Key"**
3. **Copy the API key** (looks like: `AIzaSyC...`)
4. Click **"Restrict Key"** (recommended)
5. Under **"API restrictions"**, select **"Restrict key"**
6. Check **"Cloud Text-to-Speech API"**
7. Click **"Save"**

### **1.5 Copy Your API Key**
```
Your API Key: AIzaSyC_your_key_here_xxxxxxxxxxxxx
```
**Keep this safe!** You'll need it in the next step.

---

## Step 2: Add API Key to Your Project

### **2.1 Edit .env File**

Open `backend/.env` and add:

```env
# Google Cloud Text-to-Speech
GOOGLE_CLOUD_TTS_API_KEY=AIzaSyC_your_key_here_xxxxxxxxxxxxx
TTS_PROVIDER=google
```

Replace `AIzaSyC_your_key_here_xxxxxxxxxxxxx` with your actual API key.

---

## Step 3: Install Required Package

Open terminal and run:

```bash
cd backend
npm install @google-cloud/text-to-speech
```

---

## Step 4: I'll Implement the Integration

I'll create the Google Cloud TTS service for you now...

---

## What You'll Get:

✅ **High-Quality Voices** - Professional TTS
✅ **All Indian Languages** - Hindi, Tamil, Telugu, Bengali, etc.
✅ **Male & Female Voices** - Multiple options
✅ **Natural Speech** - WaveNet voices
✅ **Consistent Quality** - Same on all devices
✅ **Fast Generation** - Cached audio files

---

## Cost:

- **Free Tier:** $300 credits (lasts months!)
- **After Free Tier:** ~$4 per 1 million characters
- **Your Demo:** Probably costs $0.01-0.10 total
- **Very affordable!**

---

## Ready?

Once you have your API key, tell me and I'll complete the integration!

