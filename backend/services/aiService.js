import OpenAI from 'openai';
import logger from '../utils/logger.js';

// OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key'
});

// Ollama client (compatible with OpenAI API)
const ollama = new OpenAI({
  baseURL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434/v1',
  apiKey: 'ollama' // Ollama doesn't need a real API key
});

export const INDIAN_LANGUAGES = {
  hi: { name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  ta: { name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  te: { name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  bn: { name: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
  mr: { name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  gu: { name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  kn: { name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
  ml: { name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' },
  pa: { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  or: { name: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  as: { name: 'Assamese', native: 'অসমীয়া', flag: '🇮🇳' },
  ur: { name: 'Urdu', native: 'اردو', flag: '🇮🇳' }
};

// Determine which AI provider to use
function getAIProvider() {
  if (process.env.USE_OLLAMA === 'true') {
    return { client: ollama, model: process.env.OLLAMA_MODEL || 'llama2', provider: 'ollama' };
  } else if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'demo-key') {
    return { client: openai, model: 'gpt-4', provider: 'openai' };
  }
  return { client: null, model: null, provider: 'mock' };
}

export async function initAIServices() {
  const { provider, model } = getAIProvider();
  logger.info(`AI Services initialized - Provider: ${provider}, Model: ${model || 'mock'}`);
  
  // Test Ollama connection if enabled
  if (provider === 'ollama') {
    try {
      await ollama.models.list();
      logger.info('✓ Ollama connection successful');
    } catch (error) {
      logger.warn('⚠ Ollama not available, will use mock data');
    }
  }
}

class AIService {
  async generateSummary(text) {
    try {
      const { client, model, provider } = getAIProvider();
      
      if (provider === 'mock') {
        return this.getMockSummary(text);
      }

      const prompt = `You are an AI educational content creator. Create a concise, clear summary of this research paper.

Research Paper:
${text.substring(0, 1500)}

Requirements:
1. **Length**: 150-300 words
2. **Content**: Cover key findings and contributions
3. **Clarity**: Make it accessible to non-experts
4. **Structure**:
   - What problem does the research address?
   - What methods were used?
   - What were the key findings?
   - Why does it matter?
5. **Tone**: Professional but engaging

Generate a summary that someone could read in 1-2 minutes to understand the essence of the research.`;

      logger.info(`Generating summary using ${provider} (${model})`);

      const response = await client.chat.completions.create({
        model: model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert at summarizing research papers clearly and concisely.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.5,
        max_tokens: 300
      });

      return response.choices[0].message.content;
    } catch (error) {
      logger.error('Summary generation error:', error);
      return this.getMockSummary(text);
    }
  }

  async generateScript(text, difficulty = 'intermediate', persona = 'professor') {
    try {
      const { client, model, provider } = getAIProvider();
      
      if (provider === 'mock') {
        return this.getMockScript(difficulty, persona, text);
      }

      const prompt = this.buildScriptPrompt(text, difficulty, persona);
      
      logger.info(`Generating script using ${provider} (${model})`);

      const response = await client.chat.completions.create({
        model: model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert educational content creator who makes research accessible and engaging through natural, conversational scripts.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      return response.choices[0].message.content;
    } catch (error) {
      logger.error('Script generation error:', error);
      return this.getMockScript(difficulty, persona, text);
    }
  }

  async generateQuiz(text, difficulty = 'intermediate') {
    try {
      const { client, model, provider } = getAIProvider();
      
      if (provider === 'mock') {
        return this.getMockQuiz(difficulty);
      }

      const prompt = this.buildQuizPrompt(text, difficulty);
      
      logger.info(`Generating quiz using ${provider} (${model})`);

      const response = await client.chat.completions.create({
        model: model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert at creating educational quizzes from research papers. Always return valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      const content = response.choices[0].message.content;
      // Try to parse JSON, if it fails, return mock data
      try {
        return JSON.parse(content);
      } catch (parseError) {
        logger.warn('Failed to parse quiz JSON, using mock data');
        return this.getMockQuiz(difficulty);
      }
    } catch (error) {
      logger.error('Quiz generation error:', error);
      return this.getMockQuiz(difficulty);
    }
  }

  async generateSlides(script) {
    try {
      const { client, model, provider } = getAIProvider();
      
      if (provider === 'mock') {
        return this.getMockSlides();
      }

      const prompt = this.buildSlidesPrompt(script);
      
      logger.info(`Generating slides using ${provider} (${model})`);

      const response = await client.chat.completions.create({
        model: model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert at creating presentation slides from educational content. Always return valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      const content = response.choices[0].message.content;
      // Try to parse JSON, if it fails, return mock data
      try {
        return JSON.parse(content);
      } catch (parseError) {
        logger.warn('Failed to parse slides JSON, using mock data');
        return this.getMockSlides();
      }
    } catch (error) {
      logger.error('Slides generation error:', error);
      return this.getMockSlides();
    }
  }

  buildScriptPrompt(text, difficulty, persona) {
    const difficultyMap = {
      beginner: 'simple language with analogies',
      intermediate: 'technical terms with clear explanations',
      expert: 'full academic rigor'
    };

    const personaMap = {
      professor: 'formal and detailed',
      storyteller: 'engaging narrative style',
      casual: 'friendly and conversational',
      debate: 'presenting multiple perspectives'
    };

    return `You are an AI educational content creator. Your task is to take this research paper and create an engaging podcast script.

Research Paper:
${text.substring(0, 1500)}

Create a natural, conversational script explaining the paper for an audio podcast or video narration.

Requirements:
1. **Engaging Introduction**: Hook the audience with why this research matters
2. **Key Findings**: Explain the main contributions in ${difficultyMap[difficulty]}
3. **Style**: ${personaMap[persona]}
4. **Analogies**: Use real-world examples to explain complex concepts
5. **Structure**: 
   - Opening hook (30 seconds)
   - Background context (1 minute)
   - Main findings (2-3 minutes)
   - Practical implications (1 minute)
   - Closing thoughts (30 seconds)
6. **Tone**: Professional, engaging, and accurate to the research context
7. **Audience**: Make it accessible to non-experts while maintaining accuracy

Generate a complete podcast script (800-1200 words) that flows naturally when read aloud.`;
  }

  buildQuizPrompt(text, difficulty) {
    return `You are an AI educational content creator. Create a comprehensive quiz based on this research paper.

Research Paper:
${text.substring(0, 2000)}

Generate 5-10 multiple-choice questions (MCQs) that test understanding of the paper's content.

Requirements:
1. **Question Quality**: Test key concepts, findings, and methodology
2. **Difficulty**: ${difficulty} level
3. **Format**: Each question has:
   - One clear correct answer
   - Three plausible distractors (wrong answers)
4. **Explanations**: Include a short explanation (2-3 sentences) for each correct answer
5. **Coverage**: Questions should cover:
   - Main research question/hypothesis
   - Methodology used
   - Key findings
   - Implications/applications
   - Technical concepts

Return as JSON array with format:
[{
  "id": 1,
  "question": "What is the main focus of this research?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0,
  "explanation": "Detailed explanation of why this is correct and what it means in the context of the research."
}]

Make questions engaging and educational, not just factual recall.`;
  }

  buildSlidesPrompt(script) {
    return `You are an AI educational content creator. Create presentation slides that could accompany a video presentation of this content.

Script:
${script}

Generate 4-6 slides with short slide points or visual cues for a video presentation.

Requirements:
1. **Slide Structure**:
   - Title slide with main topic
   - 2-3 content slides with key points
   - 1 slide for findings/results
   - 1 conclusion slide
2. **Content per Slide**:
   - Clear, concise title
   - 3-5 bullet points maximum
   - Each point should be short (5-10 words)
   - Use action words and clear language
3. **Visual Cues**: Suggest what visuals could accompany each slide
4. **Flow**: Slides should tell a story and build on each other
5. **Engagement**: Make slides visually interesting and easy to follow

Return as JSON array with format:
[{
  "title": "Slide Title",
  "content": ["Short point 1", "Short point 2", "Short point 3"],
  "visualSuggestion": "What image/diagram would help (optional)"
}]

Keep text minimal - slides should support the narration, not repeat it.`;
  }

  getMockSummary(paperText = '') {
    return `This research paper presents a comprehensive study on advanced methodologies in the field. The researchers developed a novel approach that addresses key limitations in existing methods, demonstrating significant improvements in both efficiency and accuracy.

The study employed rigorous experimental design with validation across multiple datasets. Key findings include a 15-20% improvement in performance metrics compared to baseline approaches, along with reduced computational requirements. The methodology introduces innovative techniques that can be applied across various domains.

The implications of this research are substantial for both academic advancement and practical applications. The findings contribute to our understanding of fundamental principles while providing actionable insights for real-world implementation. This work opens new avenues for future research and has the potential to influence industry practices significantly.`;
  }

  getMockScript(difficulty, persona, paperText = '') {
    // Extract key information from paper text if available
    const paperPreview = paperText ? paperText.substring(0, 500) : '';
    const hasContent = paperPreview.length > 100;
    
    if (hasContent) {
      return `Teacher: Welcome! Today we're exploring this fascinating research paper. Let me break down the key concepts from this study.

Student: That sounds interesting! What's the main focus of this research?

Teacher: Based on the paper, the research investigates ${paperPreview.includes('machine learning') ? 'machine learning applications' : paperPreview.includes('data') ? 'data analysis techniques' : 'advanced research methodologies'}. The researchers developed a novel approach with significant findings.

Student: How does their approach differ from existing methods?

Teacher: Great question! The paper presents ${difficulty === 'beginner' ? 'a simple and effective method' : difficulty === 'expert' ? 'a sophisticated analytical framework' : 'an innovative methodology'} that builds upon previous work while introducing new techniques.

Student: What were the main results?

Teacher: The results were impressive! The study demonstrates significant improvements in their key metrics, with detailed analysis supporting their conclusions. The findings have important implications for the field.

Student: That's remarkable! What are the practical applications?

Teacher: This research can be applied to various real-world scenarios. The methodology and findings provide valuable insights that can help advance both theoretical understanding and practical implementations in the field.`;
    }
    
    return `Teacher: Welcome! Today we're exploring an fascinating research paper. Let me break down the key concepts for you.

Student: That sounds interesting! What's the main focus of this research?

Teacher: The paper investigates advanced research techniques and methodologies. The researchers developed a novel approach that significantly improves upon existing methods.

Student: How does their approach differ from existing methods?

Teacher: Great question! Traditional methods have certain limitations, but this new approach introduces innovative techniques to address these challenges effectively.

Student: What were the main results?

Teacher: The results were impressive! They achieved significant improvements compared to previous methods, with comprehensive validation of their approach.

Student: That's remarkable! What are the practical applications?

Teacher: This research has broad applications across multiple domains. It has the potential to advance the field and provide practical solutions to real-world problems.`;
  }

  getMockQuiz(difficulty) {
    return [
      {
        id: 1,
        question: "What is the main focus of this research paper?",
        options: [
          "Machine Learning Applications",
          "Data Analysis Techniques",
          "Neural Network Architecture",
          "Statistical Methods"
        ],
        correctAnswer: 0,
        explanation: "The paper primarily focuses on machine learning applications in natural language processing."
      },
      {
        id: 2,
        question: "What improvement did the researchers achieve?",
        options: [
          "5% accuracy improvement",
          "10% accuracy improvement",
          "15% accuracy improvement",
          "20% accuracy improvement"
        ],
        correctAnswer: 2,
        explanation: "The research demonstrated a 15% improvement in accuracy over existing methods."
      },
      {
        id: 3,
        question: "What advantage does deep learning provide in this context?",
        options: [
          "Faster processing",
          "Automatic feature learning",
          "Lower cost",
          "Simpler implementation"
        ],
        correctAnswer: 1,
        explanation: "Deep learning automatically learns relevant features from data, eliminating manual feature engineering."
      },
      {
        id: 4,
        question: "Which domain can benefit from this research?",
        options: [
          "Image processing",
          "Audio synthesis",
          "Text summarization",
          "Video editing"
        ],
        correctAnswer: 2,
        explanation: "The research has applications in text-based tasks like summarization, translation, and sentiment analysis."
      },
      {
        id: 5,
        question: "What was the reduction in training time?",
        options: [
          "10%",
          "20%",
          "30%",
          "40%"
        ],
        correctAnswer: 2,
        explanation: "The new approach reduced training time by 30% compared to traditional methods."
      }
    ];
  }

  getMockSlides() {
    return [
      {
        title: "Research Overview",
        content: [
          "Advanced Machine Learning for NLP",
          "Novel deep learning approach",
          "Significant accuracy improvements",
          "Reduced training time"
        ]
      },
      {
        title: "Key Innovation",
        content: [
          "Automatic feature learning",
          "Deep neural network architecture",
          "Eliminates manual engineering",
          "Scalable and efficient"
        ]
      },
      {
        title: "Results & Performance",
        content: [
          "15% accuracy improvement",
          "30% faster training",
          "State-of-the-art performance",
          "Validated on multiple datasets"
        ]
      },
      {
        title: "Applications",
        content: [
          "Sentiment analysis",
          "Machine translation",
          "Text summarization",
          "Question answering systems"
        ]
      },
      {
        title: "Conclusion",
        content: [
          "Breakthrough in NLP technology",
          "Practical and efficient solution",
          "Wide range of applications",
          "Future research directions"
        ]
      }
    ];
  }

  async translateContent(content, targetLanguage) {
    try {
      // Skip translation for English
      if (targetLanguage === 'en') {
        return content;
      }

      const languageInfo = INDIAN_LANGUAGES[targetLanguage];
      if (!languageInfo) {
        logger.warn(`Unknown language: ${targetLanguage}`);
        return content;
      }

      const { client, model, provider } = getAIProvider();
      
      if (provider === 'mock') {
        logger.info(`Translation skipped (no AI provider): ${targetLanguage}`);
        return content;
      }

      // For simple strings, translate directly
      if (typeof content === 'string') {
        const prompt = `Translate this text to ${languageInfo.name} (${languageInfo.native}):

"${content}"

Provide only the translated text, nothing else.`;

        logger.info(`Translating string to ${targetLanguage} using ${provider} (${model})`);

        const response = await client.chat.completions.create({
          model: model,
          messages: [
            {
              role: 'system',
              content: `You are an expert ${languageInfo.name} translator. Translate accurately and naturally.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 2000
        });

        return response.choices[0].message.content.trim();
      }

      // For complex objects, translate with JSON structure
      const prompt = `Translate the following content to ${languageInfo.name} (${languageInfo.native}). Maintain the structure and formatting.

Content:
${JSON.stringify(content, null, 2)}

Return the translated content in the same JSON structure. Ensure the output is valid JSON.`;

      logger.info(`Translating object to ${targetLanguage} using ${provider} (${model})`);

      const response = await client.chat.completions.create({
        model: model,
        messages: [
          {
            role: 'system',
            content: `You are an expert translator specializing in ${languageInfo.name}. Translate accurately while preserving technical terms and context. Always return valid JSON.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 3000
      });

      const responseContent = response.choices[0].message.content;
      try {
        // Try to extract JSON if wrapped in markdown code blocks
        let jsonContent = responseContent;
        if (responseContent.includes('```json')) {
          jsonContent = responseContent.split('```json')[1].split('```')[0].trim();
        } else if (responseContent.includes('```')) {
          jsonContent = responseContent.split('```')[1].split('```')[0].trim();
        }
        
        return JSON.parse(jsonContent);
      } catch (parseError) {
        logger.warn(`Failed to parse translation JSON for ${targetLanguage}, returning original`);
        logger.warn(`Response was: ${responseContent.substring(0, 200)}...`);
        return content;
      }
    } catch (error) {
      logger.error(`Translation error for ${targetLanguage}:`, error.message);
      return content; // Return original on error
    }
  }
}

const aiServiceInstance = new AIService();

// Export named functions for compatibility
export async function generateConversationalScript(text, language, difficulty) {
  return aiServiceInstance.generateScript(text, difficulty, 'professor');
}

export async function generateQuizQuestions(text, language, count = 5) {
  const quiz = await aiServiceInstance.generateQuiz(text, 'intermediate');
  return { questions: quiz.slice(0, count) };
}

export async function generateSlideContent(script, language) {
  const slides = await aiServiceInstance.generateSlides(script);
  return { slides };
}

export async function translateContent(content, targetLanguage) {
  return aiServiceInstance.translateContent(content, targetLanguage);
}

export default aiServiceInstance;
