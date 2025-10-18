// Text-to-Speech Service
// Supports multiple TTS providers

import logger from '../utils/logger.js';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TTSService {
  constructor() {
    this.provider = this.determineProvider();
    this.googleApiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY;
    this.kokoroUrl = process.env.KOKORO_TTS_URL || 'http://localhost:8880';
    this.audioCache = path.join(__dirname, '../storage/audio-cache');
    this.ensureAudioCacheDir();
    logger.info(`TTS Service initialized - Provider: ${this.provider}`);
  }

  determineProvider() {
    // Priority: Kokoro > Google Cloud > Browser
    if (process.env.USE_KOKORO === 'true') {
      return 'kokoro';
    } else if (process.env.GOOGLE_CLOUD_TTS_API_KEY && process.env.GOOGLE_CLOUD_TTS_API_KEY !== 'demo-key') {
      return 'google';
    }
    return 'browser';
  }

  ensureAudioCacheDir() {
    if (!fs.existsSync(this.audioCache)) {
      fs.mkdirSync(this.audioCache, { recursive: true });
    }
  }

  // Language mapping for better voice selection
  getLanguageCode(lang) {
    const languageMap = {
      'hi': 'hi-IN',
      'ta': 'ta-IN',
      'te': 'te-IN',
      'bn': 'bn-IN',
      'mr': 'mr-IN',
      'gu': 'gu-IN',
      'kn': 'kn-IN',
      'ml': 'ml-IN',
      'pa': 'pa-IN',
      'or': 'or-IN',
      'as': 'as-IN',
      'ur': 'ur-IN',
      'en': 'en-US'
    };
    return languageMap[lang] || 'en-US';
  }

  // Get voice recommendations for browser TTS
  getVoiceRecommendations(language, gender = 'female') {
    const recommendations = {
      'hi-IN': {
        female: ['Microsoft Heera - Hindi (India)', 'Google हिन्दी', 'Lekha'],
        male: ['Microsoft Hemant - Hindi (India)', 'Google हिन्दी']
      },
      'ta-IN': {
        female: ['Microsoft Heera - Tamil (India)', 'Google தமிழ்'],
        male: ['Microsoft Valluvar - Tamil (India)']
      },
      'te-IN': {
        female: ['Microsoft Heera - Telugu (India)', 'Google తెలుగు'],
        male: ['Microsoft Chaitanya - Telugu (India)']
      },
      'en-US': {
        female: ['Microsoft Zira', 'Google US English Female', 'Samantha'],
        male: ['Microsoft David', 'Google US English Male', 'Alex']
      }
    };

    return recommendations[language] || recommendations['en-US'];
  }

  // Generate audio metadata for frontend
  generateAudioMetadata(text, language, gender = 'female') {
    const langCode = this.getLanguageCode(language);
    const voices = this.getVoiceRecommendations(langCode, gender);

    return {
      text,
      language: langCode,
      gender,
      recommendedVoices: voices[gender],
      provider: this.provider,
      settings: {
        rate: 0.85,
        pitch: 1.0,
        volume: 1.0
      }
    };
  }

  // Google Cloud TTS integration
  async generateWithGoogleTTS(text, language, gender = 'female') {
    if (!this.googleApiKey) {
      logger.error('Google Cloud TTS API key not configured');
      return null;
    }

    try {
      const langCode = this.getLanguageCode(language);
      
      // Voice selection based on language and gender
      const voiceMap = {
        'hi-IN': { female: 'hi-IN-Wavenet-A', male: 'hi-IN-Wavenet-B' },
        'ta-IN': { female: 'ta-IN-Wavenet-A', male: 'ta-IN-Wavenet-B' },
        'te-IN': { female: 'te-IN-Standard-A', male: 'te-IN-Standard-B' },
        'bn-IN': { female: 'bn-IN-Wavenet-A', male: 'bn-IN-Wavenet-B' },
        'mr-IN': { female: 'mr-IN-Wavenet-A', male: 'mr-IN-Wavenet-B' },
        'gu-IN': { female: 'gu-IN-Wavenet-A', male: 'gu-IN-Wavenet-B' },
        'kn-IN': { female: 'kn-IN-Wavenet-A', male: 'kn-IN-Wavenet-B' },
        'ml-IN': { female: 'ml-IN-Wavenet-A', male: 'ml-IN-Wavenet-B' },
        'pa-IN': { female: 'pa-IN-Wavenet-A', male: 'pa-IN-Wavenet-B' },
        'en-US': { female: 'en-US-Wavenet-F', male: 'en-US-Wavenet-D' }
      };

      const voiceName = voiceMap[langCode]?.[gender] || voiceMap['en-US'][gender];

      // Generate cache filename
      const cacheKey = `${Buffer.from(text).toString('base64').substring(0, 32)}_${langCode}_${gender}`;
      const cacheFile = path.join(this.audioCache, `${cacheKey}.mp3`);

      // Check cache
      if (fs.existsSync(cacheFile)) {
        logger.info(`Using cached audio: ${cacheKey}`);
        return {
          audioContent: fs.readFileSync(cacheFile, 'base64'),
          cached: true
        };
      }

      // Call Google Cloud TTS API
      const response = await axios.post(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${this.googleApiKey}`,
        {
          input: { text },
          voice: {
            languageCode: langCode,
            name: voiceName,
            ssmlGender: gender.toUpperCase()
          },
          audioConfig: {
            audioEncoding: 'MP3',
            speakingRate: 0.9,
            pitch: 0,
            volumeGainDb: 0
          }
        }
      );

      const audioContent = response.data.audioContent;

      // Cache the audio
      fs.writeFileSync(cacheFile, Buffer.from(audioContent, 'base64'));
      logger.info(`Generated and cached audio: ${cacheKey}`);

      return {
        audioContent,
        cached: false
      };

    } catch (error) {
      logger.error('Google TTS error:', error.response?.data || error.message);
      return null;
    }
  }

  // Kokoro TTS integration (FREE, local, high-quality)
  async generateWithKokoroTTS(text, language, gender = 'female') {
    try {
      const langCode = this.getLanguageCode(language);
      
      // Generate cache filename
      const cacheKey = `kokoro_${Buffer.from(text).toString('base64').substring(0, 32)}_${langCode}_${gender}`;
      const cacheFile = path.join(this.audioCache, `${cacheKey}.mp3`);

      // Check cache
      if (fs.existsSync(cacheFile)) {
        logger.info(`Using cached Kokoro audio: ${cacheKey}`);
        return {
          audioContent: fs.readFileSync(cacheFile, 'base64'),
          cached: true
        };
      }

      // Call Kokoro TTS API
      logger.info(`Generating audio with Kokoro TTS: ${langCode}, ${gender}`);
      
      const response = await axios.post(
        `${this.kokoroUrl}/api/tts`,
        {
          text,
          language: langCode,
          voice: gender === 'female' ? 'af' : 'am', // Kokoro voice codes
          speed: 1.0
        },
        {
          responseType: 'arraybuffer',
          timeout: 30000 // 30 second timeout
        }
      );

      const audioContent = Buffer.from(response.data).toString('base64');

      // Cache the audio
      fs.writeFileSync(cacheFile, Buffer.from(audioContent, 'base64'));
      logger.info(`Generated and cached Kokoro audio: ${cacheKey}`);

      return {
        audioContent,
        cached: false
      };

    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        logger.warn('Kokoro TTS server not running. Install and start Kokoro TTS.');
      } else {
        logger.error('Kokoro TTS error:', error.message);
      }
      return null;
    }
  }

  // For future: ElevenLabs integration
  async generateWithElevenLabs(text, language, gender = 'female') {
    // This would require ElevenLabs API key
    // Implementation placeholder for future enhancement
    logger.info('ElevenLabs would be used here with API key');
    return null;
  }
}

export default new TTSService();
