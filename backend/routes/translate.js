import express from 'express';
import { translateContent } from '../services/aiService.js';
import logger from '../utils/logger.js';

const router = express.Router();

// Translate project content
router.post('/project', async (req, res) => {
  try {
    const { slides, quiz, script, targetLanguage } = req.body;

    if (!targetLanguage) {
      return res.status(400).json({
        success: false,
        error: 'Target language is required'
      });
    }

    logger.info(`Translating content to: ${targetLanguage}`);

    const translatedContent = {};

    // Translate slides
    if (slides && Array.isArray(slides)) {
      translatedContent.slides = await translateContent(slides, targetLanguage);
    }

    // Translate quiz
    if (quiz && Array.isArray(quiz)) {
      translatedContent.quiz = await translateContent(quiz, targetLanguage);
    }

    // Translate script
    if (script) {
      translatedContent.script = await translateContent(script, targetLanguage);
    }

    res.json({
      success: true,
      language: targetLanguage,
      content: translatedContent
    });

  } catch (error) {
    logger.error('Translation error:', error);
    res.status(500).json({
      success: false,
      error: 'Translation failed',
      message: error.message
    });
  }
});

export default router;
