import { Router } from 'express';
import { 
  generateConversationalScript, 
  generateQuizQuestions, 
  generateSlideContent,
  INDIAN_LANGUAGES 
} from '../services/aiService.js';
import logger from '../utils/logger.js';

const router = Router();

// Debug endpoint to check AI provider configuration
router.get('/debug-provider', (req, res) => {
  const config = {
    USE_OLLAMA: process.env.USE_OLLAMA,
    OLLAMA_MODEL: process.env.OLLAMA_MODEL,
    OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY ? 'SET' : 'NOT SET',
    expectedProvider: process.env.USE_OLLAMA === 'true' ? 'ollama' : 'mock'
  };
  logger.info('Debug provider check:', config);
  res.json(config);
});

// Generate conversational script from paper content
router.post('/generate-script', async (req, res) => {
  try {
    const { paperContent, language = 'en', difficulty = 'intermediate' } = req.body;
    
    if (!paperContent) {
      return res.status(400).json({
        error: { message: 'Paper content is required' }
      });
    }
    
    logger.info('Generating script', { language, difficulty });
    
    const script = await generateConversationalScript(paperContent, language, difficulty);
    
    res.json({
      success: true,
      script,
      language,
      difficulty,
      wordCount: script.split(' ').length,
      estimatedDuration: Math.ceil(script.split(' ').length / 150) // ~150 words per minute
    });
  } catch (error) {
    logger.error('Failed to generate script:', error);
    res.status(500).json({
      error: { message: error.message || 'Failed to generate script' }
    });
  }
});

// Generate quiz questions from script
router.post('/generate-quiz', async (req, res) => {
  try {
    const { script, language = 'en', count = 5 } = req.body;
    
    if (!script) {
      return res.status(400).json({
        error: { message: 'Script content is required' }
      });
    }
    
    logger.info('Generating quiz', { language, count });
    
    const quiz = await generateQuizQuestions(script, language, count);
    
    res.json({
      success: true,
      quiz,
      language,
      totalQuestions: quiz.questions?.length || 0
    });
  } catch (error) {
    logger.error('Failed to generate quiz:', error);
    res.status(500).json({
      error: { message: error.message || 'Failed to generate quiz' }
    });
  }
});

// Generate slide content from script
router.post('/generate-slides', async (req, res) => {
  try {
    const { script, language = 'en' } = req.body;
    
    if (!script) {
      return res.status(400).json({
        error: { message: 'Script content is required' }
      });
    }
    
    logger.info('Generating slides', { language });
    
    const slides = await generateSlideContent(script, language);
    
    res.json({
      success: true,
      slides,
      language,
      totalSlides: slides.slides?.length || 0
    });
  } catch (error) {
    logger.error('Failed to generate slides:', error);
    res.status(500).json({
      error: { message: error.message || 'Failed to generate slides' }
    });
  }
});

// Get supported languages
router.get('/languages', (req, res) => {
  res.json({
    success: true,
    languages: Object.entries(INDIAN_LANGUAGES).map(([code, info]) => ({
      code,
      ...info
    })),
    total: Object.keys(INDIAN_LANGUAGES).length
  });
});

// Test AI service health
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'operational',
    services: {
      openai: process.env.OPENAI_API_KEY ? 'configured' : 'not configured',
      elevenlabs: process.env.ELEVENLABS_API_KEY ? 'configured' : 'not configured'
    }
  });
});

export default router;
