import express from 'express';
import ttsService from '../services/ttsService.js';
import logger from '../utils/logger.js';

const router = express.Router();

// Generate audio for text
router.post('/generate', async (req, res) => {
  try {
    const { text, language = 'en', gender = 'female' } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    logger.info(`Generating audio: ${language}, ${gender}, ${text.length} chars`);

    // Try Kokoro TTS first (if enabled)
    if (process.env.USE_KOKORO === 'true') {
      const result = await ttsService.generateWithKokoroTTS(text, language, gender);
      
      if (result) {
        return res.json({
          success: true,
          audioContent: result.audioContent,
          cached: result.cached,
          provider: 'kokoro',
          language,
          gender
        });
      }
      // If Kokoro fails, continue to next option
      logger.warn('Kokoro TTS failed, trying next provider...');
    }

    // Try Google Cloud TTS
    if (process.env.GOOGLE_CLOUD_TTS_API_KEY && process.env.GOOGLE_CLOUD_TTS_API_KEY !== 'demo-key') {
      const result = await ttsService.generateWithGoogleTTS(text, language, gender);
      
      if (result) {
        return res.json({
          success: true,
          audioContent: result.audioContent,
          cached: result.cached,
          provider: 'google',
          language,
          gender
        });
      }
    }

    // Fallback to browser TTS metadata
    const metadata = ttsService.generateAudioMetadata(text, language, gender);
    res.json({
      success: true,
      metadata,
      provider: 'browser',
      message: 'Using browser TTS. For better quality, install Kokoro TTS or configure Google Cloud TTS API key.'
    });

  } catch (error) {
    logger.error('TTS generation error:', error);
    res.status(500).json({ error: 'Failed to generate audio' });
  }
});

// Get available voices
router.get('/voices', (req, res) => {
  const { language } = req.query;

  const allVoices = {
    'hi': {
      google: [
        { name: 'hi-IN-Wavenet-A', gender: 'female', quality: 'premium' },
        { name: 'hi-IN-Wavenet-B', gender: 'male', quality: 'premium' },
        { name: 'hi-IN-Wavenet-C', gender: 'male', quality: 'premium' },
        { name: 'hi-IN-Wavenet-D', gender: 'female', quality: 'premium' }
      ]
    },
    'ta': {
      google: [
        { name: 'ta-IN-Wavenet-A', gender: 'female', quality: 'premium' },
        { name: 'ta-IN-Wavenet-B', gender: 'male', quality: 'premium' }
      ]
    },
    'te': {
      google: [
        { name: 'te-IN-Standard-A', gender: 'female', quality: 'standard' },
        { name: 'te-IN-Standard-B', gender: 'male', quality: 'standard' }
      ]
    },
    'bn': {
      google: [
        { name: 'bn-IN-Wavenet-A', gender: 'female', quality: 'premium' },
        { name: 'bn-IN-Wavenet-B', gender: 'male', quality: 'premium' }
      ]
    }
  };

  if (language) {
    res.json({
      success: true,
      language,
      voices: allVoices[language] || []
    });
  } else {
    res.json({
      success: true,
      voices: allVoices
    });
  }
});

// Check TTS service status
router.get('/status', (req, res) => {
  const useKokoro = process.env.USE_KOKORO === 'true';
  const hasGoogleKey = process.env.GOOGLE_CLOUD_TTS_API_KEY && process.env.GOOGLE_CLOUD_TTS_API_KEY !== 'demo-key';
  
  let provider = 'browser';
  let recommendation = 'Install Kokoro TTS or configure Google Cloud TTS for better quality';
  
  if (useKokoro) {
    provider = 'kokoro';
    recommendation = 'Using Kokoro TTS (FREE, high-quality)';
  } else if (hasGoogleKey) {
    provider = 'google';
    recommendation = 'Using Google Cloud TTS';
  }

  res.json({
    success: true,
    provider,
    configured: {
      kokoro: useKokoro,
      google: hasGoogleKey,
      browser: true
    },
    recommendation
  });
});

export default router;
