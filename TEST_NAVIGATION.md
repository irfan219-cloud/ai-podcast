# 🧪 Testing Navigation & Audio

## Quick Test Steps

1. **Open Browser Console** (Press F12)
2. **Go to a project** with slides
3. **Click Video tab**
4. **Click Play button** ▶️
5. **Watch console for logs**

## Expected Console Output

### When clicking Play:
```
▶️ Starting playback for slide: 0
🎤 speakSlide called for index: 0
Total slides: 5
📝 Text to speak: Introduction...
```

### When clicking Next:
```
Next slide clicked, current: 0
Total slides: 5
Moving to slide: 1
🎤 speakSlide called for index: 1
```

## If Nothing Happens

### Check 1: Are there slides?
Look for: `Total slides: 0` or `Total slides: undefined`
- **Problem**: No slides data
- **Solution**: Project needs to be regenerated

### Check 2: Are buttons disabled?
- Previous button should be disabled on first slide
- Next button should be disabled on last slide
- If both disabled, no slides exist

### Check 3: Is audio muted?
- Check if mute button is active
- Audio won't play if muted

## Manual Fix

If slides exist but navigation doesn't work, try:

1. **Refresh page** (Ctrl + F5)
2. **Check browser console** for errors
3. **Try clicking buttons multiple times**
4. **Toggle play/pause**

## Debug Commands

Open browser console and type:

```javascript
// Check if slides exist
console.log('Slides:', document.querySelector('[class*="slide"]'))

// Check current slide state
console.log('Current slide:', 0)

// Force navigation (if functions are available)
// This won't work if functions are not in scope
```
