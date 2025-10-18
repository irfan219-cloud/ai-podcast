import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  Share2,
  Globe,
  BookOpen,
  Video,
  FileText,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Sparkles,
  Award,
  Clock,
  BarChart3,
  Languages,
  User,
  AlertCircle,
  Info,
  Mic,
  Headphones
} from 'lucide-react'
import toast from 'react-hot-toast'

const API = 'http://localhost:5000/api'

const ProjectView = () => {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('hi')
  const [activeTab, setActiveTab] = useState('podcast')
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioRef, setAudioRef] = useState(null)
  const [voiceGender, setVoiceGender] = useState('female') // 'male' or 'female'
  const [translatedContent, setTranslatedContent] = useState({}) // Cache translations
  const [translating, setTranslating] = useState(false)
  const [systemStatus, setSystemStatus] = useState({ tts: 'unknown', translation: 'unknown' })

  // Get quiz from project or use mock data
  const getQuiz = () => {
    if (project?.quiz && Array.isArray(project.quiz) && project.quiz.length > 0) {
      return project.quiz.map((q, idx) => ({
        id: q.id || idx + 1,
        question: q.question,
        options: q.options,
        correct: q.correctAnswer,
        explanation: q.explanation
      }));
    }
    // Fallback mock quiz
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
        correct: 0,
        explanation: "The paper primarily discusses machine learning applications."
      },
      {
        id: 2,
        question: "Which methodology was used in the study?",
        options: [
          "Qualitative Analysis",
          "Quantitative Analysis",
          "Mixed Methods",
          "Case Study"
        ],
        correct: 1,
        explanation: "The researchers employed quantitative analysis with statistical validation."
      },
      {
        id: 3,
        question: "What was the key finding of the research?",
        options: [
          "95% accuracy achieved",
          "No significant results",
          "Further research needed",
          "Inconclusive data"
        ],
        correct: 0,
        explanation: "The model achieved 95% accuracy on the test dataset."
      }
    ];
  };

  const mockQuiz = getQuiz();

  useEffect(() => {
    fetchProject()
    checkSystemStatus()

    // Load speech synthesis voices
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices()
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices()
      }
    }

    // Cleanup on unmount
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [id])

  const checkSystemStatus = async () => {
    try {
      const response = await fetch(`${API}/tts/status`)
      const data = await response.json()
      setSystemStatus({
        tts: data.configured?.google ? 'google' : 'browser',
        translation: 'browser' // Will be updated when we check translation
      })
    } catch (error) {
      console.error('Failed to check system status:', error)
      setSystemStatus({ tts: 'browser', translation: 'browser' })
    }
  }

  const fetchProject = async () => {
    try {
      console.log('Fetching project:', id);
      const res = await fetch(`${API}/projects/${id}`)
      console.log('Response status:', res.status);
      
      if (!res.ok) {
        throw new Error(`Project not found (${res.status})`)
      }
      
      const data = await res.json()
      console.log('Project data received:', {
        id: data.id,
        title: data.title,
        status: data.status,
        hasScript: !!data.script,
        hasSlides: !!data.slides,
        hasQuiz: !!data.quiz
      });
      
      // Backend returns project directly, not wrapped in {project: ...}
      setProject(data)
      if (data?.languages?.length > 0) {
        setCurrentLanguage(data.languages[0])
      }
    } catch (error) {
      console.error('Failed to fetch project:', error)
      toast.error('Failed to load project: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleQuizAnswer = (questionId, answerIndex) => {
    if (!quizSubmitted) {
      setQuizAnswers(prev => ({
        ...prev,
        [questionId]: answerIndex
      }))
    }
  }

  const handleQuizSubmit = () => {
    const quiz = getCurrentQuiz();
    let correctCount = 0
    quiz.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        correctCount++
      }
    })
    setScore(correctCount)
    setQuizSubmitted(true)
    toast.success(`You scored ${correctCount}/${quiz.length}!`)
  }

  const nextSlide = () => {
    console.log('Next slide clicked, current:', currentSlide);
    const slides = getCurrentSlides();
    console.log('Total slides:', slides?.length);
    if (slides && currentSlide < slides.length - 1) {
      const newSlide = currentSlide + 1;
      console.log('Moving to slide:', newSlide);
      setCurrentSlide(newSlide);
      // Auto-play audio for new slide if playing
      if (playing && !muted) {
        setTimeout(() => speakSlide(newSlide), 100);
      }
    } else {
      console.log('Cannot go next - at last slide or no slides');
    }
  };

  const previousSlide = () => {
    console.log('Previous slide clicked, current:', currentSlide);
    if (currentSlide > 0) {
      const newSlide = currentSlide - 1;
      console.log('Moving to slide:', newSlide);
      setCurrentSlide(newSlide);
      // Auto-play audio for new slide if playing
      if (playing && !muted) {
        setTimeout(() => speakSlide(newSlide), 100);
      }
    } else {
      console.log('Cannot go previous - at first slide');
    }
  };

  const speakSlide = async (slideIndex) => {
    const slides = getCurrentSlides();
    console.log('🎤 speakSlide called for index:', slideIndex, 'Total slides:', slides?.length);
    
    if (!slides || !slides[slideIndex]) {
      console.warn('⚠️ No slide found at index:', slideIndex);
      return;
    }

    // Stop any current speech
    console.log('🛑 Stopping any current audio...');
    window.speechSynthesis.cancel();
    if (audioRef) {
      audioRef.pause();
      audioRef.currentTime = 0;
    }

    // Check if we should play audio
    if (muted) {
      console.log('🔇 Audio is muted, skipping playback');
      return;
    }

    const slide = slides[slideIndex];
    const text = `${slide.title}. ${slide.content.join('. ')}`;
    console.log('📝 Text to speak:', text.substring(0, 100) + '...');

    setAudioPlaying(true);

    try {
      console.log('🌐 Attempting to use Google Cloud TTS...');
        // Try Google Cloud TTS first
        const response = await fetch('http://localhost:5000/api/tts/generate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text,
            language: currentLanguage,
            gender: voiceGender
          })
        });

        if (!response.ok) {
          throw new Error(`TTS API returned ${response.status}`);
        }

        const data = await response.json();
        console.log('📡 TTS API response:', { success: data.success, provider: data.provider, hasAudio: !!data.audioContent });

        // Check if we got actual audio content from Google Cloud TTS
        if (data.success && data.provider === 'google' && data.audioContent) {
          // Use Google Cloud TTS audio
          console.log(`🎵 Using Google Cloud TTS: ${currentLanguage}, ${voiceGender}${data.cached ? ' (cached)' : ''}`);

          const audioBlob = new Blob([Uint8Array.from(atob(data.audioContent), c => c.charCodeAt(0))], { type: 'audio/mp3' });
          const audioUrl = URL.createObjectURL(audioBlob);

          const audio = new Audio(audioUrl);
          setAudioRef(audio);

          audio.onended = () => {
            console.log('✅ Audio playback completed');
            setAudioPlaying(false);
            URL.revokeObjectURL(audioUrl);
          };

          audio.onerror = (err) => {
            console.error('❌ Google TTS audio playback error:', err);
            setAudioPlaying(false);
            URL.revokeObjectURL(audioUrl);
            // Fallback to browser TTS
            fallbackToBrowserTTS(text);
          };

          console.log('▶️ Playing Google TTS audio...');
          await audio.play();

        } else {
          // Fallback to browser TTS
          console.log('🔊 Using Browser TTS:', data.message || 'Google Cloud TTS not configured');
          fallbackToBrowserTTS(text);
        }

    } catch (error) {
      console.error('❌ TTS API error:', error.message);
      // Fallback to browser TTS
      console.log('🔊 Using Browser TTS (API unavailable)');
      fallbackToBrowserTTS(text);
    }
  };

  const fallbackToBrowserTTS = (text) => {
    try {
      console.log('🔊 Starting Browser TTS fallback...');
      // Check if speech synthesis is available
      if (!window.speechSynthesis) {
        console.error('❌ Speech synthesis not supported in this browser');
        setAudioPlaying(false);
        toast.error('Text-to-speech not supported in your browser');
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      console.log('📝 Created speech utterance, length:', text.length);

      // Enhanced language mapping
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
      }

      const targetLang = languageMap[currentLanguage] || 'en-US'
      const langCode = targetLang.split('-')[0]

      // Get all available voices (with retry for Chrome)
      let voices = window.speechSynthesis.getVoices()

      // Chrome loads voices asynchronously
      if (voices.length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          voices = window.speechSynthesis.getVoices()
          selectVoiceAndSpeak(voices, utterance, targetLang, langCode)
        }
        return
      }

      selectVoiceAndSpeak(voices, utterance, targetLang, langCode)

    } catch (error) {
      console.error('Browser TTS error:', error)
      setAudioPlaying(false)
      // Don't show error toast - log for debugging only
      console.warn('Browser TTS failed, but this is usually not critical')
    }
  }

  const selectVoiceAndSpeak = (voices, utterance, targetLang, langCode) => {
    console.log(`🔍 Searching for ${targetLang} voice...`);
    console.log(`📋 Available voices for ${langCode}:`, voices.filter(v => v.lang.startsWith(langCode)).map(v => `${v.name} (${v.lang})`));

    // Voice selection strategy
    let voice = null;

    // Strategy 1: Exact language match with gender preference
    const exactLangVoices = voices.filter(v => v.lang === targetLang);
    if (exactLangVoices.length > 0) {
      if (voiceGender === 'female') {
        voice = exactLangVoices.find(v =>
          v.name.toLowerCase().includes('female') ||
          v.name.toLowerCase().includes('heera') ||
          v.name.toLowerCase().includes('zira') ||
          v.name.toLowerCase().includes('lekha') ||
          (!v.name.toLowerCase().includes('male') && !v.name.toLowerCase().includes('man'))
        ) || exactLangVoices[0];
      } else {
        voice = exactLangVoices.find(v =>
          v.name.toLowerCase().includes('male') ||
          v.name.toLowerCase().includes('hemant') ||
          v.name.toLowerCase().includes('david') ||
          v.name.toLowerCase().includes('ravi')
        ) || exactLangVoices[0];
      }
    }

    // Strategy 2: Language code match
    if (!voice) {
      const langCodeVoices = voices.filter(v => v.lang.startsWith(langCode));
      if (langCodeVoices.length > 0) {
        voice = langCodeVoices[0];
      }
    }

    // Strategy 3: Any voice with language in name
    if (!voice) {
      voice = voices.find(v =>
        v.name.toLowerCase().includes(langCode) ||
        v.lang.toLowerCase().includes(langCode)
      );
    }

    // Strategy 4: Default voice
    if (!voice && voices.length > 0) {
      voice = voices[0];
      console.warn('⚠️ Using default voice as fallback');
    }

    // Create utterance
    utterance.lang = targetLang; // Explicitly set language

    if (voice) {
      utterance.voice = voice;
      console.log(`✅ Selected voice: ${voice.name} (${voice.lang}) - Gender: ${voiceGender}`);
    } else {
      console.warn(`⚠️ No specific voice found for ${targetLang}, using system default`);
    }

    // Optimized settings for clarity
    utterance.rate = 0.85;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    console.log('🎤 Speaking with settings:', {
      lang: utterance.lang,
      voice: voice?.name || 'default',
      rate: utterance.rate,
      pitch: utterance.pitch,
      volume: utterance.volume,
      textLength: utterance.text.length
    });

    // Set event handlers BEFORE speaking
    utterance.onstart = () => {
      console.log('🔊 Browser TTS playback started');
    };

    utterance.onend = () => {
      console.log('✅ Browser TTS playback completed');
      setAudioPlaying(false);
    };

    utterance.onerror = (error) => {
      console.error('❌ Speech synthesis error:', error);
      setAudioPlaying(false);

      // Only show error for critical issues
      if (error.error === 'not-allowed' || error.error === 'canceled') {
        console.warn('⚠️ Audio was interrupted or not allowed');
      } else {
        console.error('❌ Critical TTS error:', error.error);
        toast.error('Audio playback failed: ' + error.error);
      }
    };

    // Speak
    console.log('▶️ Starting Browser TTS speech...');
    window.speechSynthesis.speak(utterance);
  };

  const togglePlayPause = () => {
    const newPlayingState = !playing;
    setPlaying(newPlayingState);
    
    if (newPlayingState) {
      // Start playing
      console.log('▶️ Starting playback for slide:', currentSlide);
      speakSlide(currentSlide);
    } else {
      // Stop playing
      console.log('⏸️ Stopping playback');
      window.speechSynthesis.cancel();
      if (audioRef) {
        audioRef.pause();
        audioRef.currentTime = 0;
      }
      setAudioPlaying(false);
    }
  }

  const toggleMute = () => {
    setMuted(!muted)
    if (!muted) {
      window.speechSynthesis.cancel()
      setAudioPlaying(false)
    }
  }

  const fetchTranslation = async (lang) => {
    // Skip if project has pre-generated translations
    if (project.translations && project.translations[lang]) {
      console.log(`✅ Using pre-generated translation for ${lang}`);
      return;
    }

    // Skip if already translated or if English
    if (translatedContent[lang] || lang === 'en') {
      return;
    }

    setTranslating(true);
    try {
      const response = await fetch(`${API}/translate/project`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          slides: project.slides,
          quiz: project.quiz,
          script: project.script,
          targetLanguage: lang
        })
      });

      const data = await response.json();

      if (data.success) {
        setTranslatedContent(prev => ({
          ...prev,
          [lang]: data.content
        }));
        console.log(`✅ Content translated to ${lang}`);
      } else {
        console.warn(`Translation not available for ${lang}, using original content`);
      }
    } catch (error) {
      console.error('Translation error:', error);
      toast.error('Translation not available, showing original content');
    } finally {
      setTranslating(false);
    }
  };

  const handleLanguageChange = async (lang) => {
    setCurrentLanguage(lang);
    window.speechSynthesis.cancel();
    setAudioPlaying(false);

    // Fetch translation if not cached
    await fetchTranslation(lang);

    if (playing) {
      setTimeout(() => speakSlide(currentSlide), 100);
    }
  };

  // Get content in current language
  const getCurrentSlides = () => {
    if (!project) return [];
    
    // Check if project has pre-generated translations
    if (project.translations && project.translations[currentLanguage]?.slides) {
      return project.translations[currentLanguage].slides;
    }
    // Check runtime translations
    if (translatedContent[currentLanguage]?.slides) {
      return translatedContent[currentLanguage].slides;
    }
    // Fallback to original English content
    if (project.translations && project.translations['en']?.slides) {
      return project.translations['en'].slides;
    }
    // Final fallback to project.slides
    return project.slides || [];
  };

  const getCurrentQuiz = () => {
    if (!project) return [];
    
    // Check if project has pre-generated translations
    if (project.translations && project.translations[currentLanguage]?.quiz) {
      const translatedQuiz = project.translations[currentLanguage].quiz;
      return translatedQuiz.map((q, idx) => ({
        id: q.id || idx + 1,
        question: q.question,
        options: q.options,
        correct: q.correctAnswer !== undefined ? q.correctAnswer : q.correct,
        explanation: q.explanation
      }));
    }
    // Check runtime translations
    if (translatedContent[currentLanguage]?.quiz) {
      return translatedContent[currentLanguage].quiz.map((q, idx) => ({
        id: q.id || idx + 1,
        question: q.question,
        options: q.options,
        correct: q.correctAnswer !== undefined ? q.correctAnswer : q.correct,
        explanation: q.explanation
      }));
    }
    // Fallback to original English content
    if (project.translations && project.translations['en']?.quiz) {
      const englishQuiz = project.translations['en'].quiz;
      return englishQuiz.map((q, idx) => ({
        id: q.id || idx + 1,
        question: q.question,
        options: q.options,
        correct: q.correctAnswer !== undefined ? q.correctAnswer : q.correct,
        explanation: q.explanation
      }));
    }
    // Final fallback to project.quiz or mock quiz
    return getQuiz();
  };

  const getCurrentScript = () => {
    if (!project) return '';
    
    // Check if project has pre-generated translations
    if (project.translations && project.translations[currentLanguage]?.script) {
      return project.translations[currentLanguage].script;
    }
    // Check runtime translations
    if (translatedContent[currentLanguage]?.script) {
      return translatedContent[currentLanguage].script;
    }
    // Fallback to original English content
    if (project.translations && project.translations['en']?.script) {
      return project.translations['en'].script;
    }
    // Final fallback to project.script
    return project.script || '';
  };

  const handleDownload = (type) => {
    if (!project) return;

    const slugify = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

    const filename = `${slugify(project.title)}-${currentLanguage}`;

    switch (type) {
      case 'audio':
      case 'podcast': {
        toast.success(`Preparing audio download...`);
        const audioUrl = project.podcast?.[currentLanguage]?.audioUrl || project.podcast?.audioUrl;
        if (audioUrl) {
          const link = document.createElement('a');
          link.href = audioUrl;
          link.setAttribute('download', `${filename}.mp3`);
          document.body.appendChild(link);
          link.click();
          link.remove();
        } else {
          toast.error('Audio URL not found for this language.');
        }
        break;
      }
      case 'transcript': {
        toast.success(`Downloading transcript...`);
        const transcriptContent = `Title: ${project.title}\nDescription: ${project.description || 'N/A'}\nLanguage: ${currentLanguage.toUpperCase()}\n\n---\n\n${getCurrentScript()}`;
        const blob = new Blob([transcriptContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${filename}-transcript.txt`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        break;
      }
      case 'bundle': {
        toast.success(`Exporting complete bundle...`);
        const bundle = {
          title: project.title,
          description: project.description,
          metadata: project.metadata,
          languages: project.languages,
          ...project.translations,
          // Add original english content as a fallback
          en: {
            script: project.script,
            slides: project.slides,
            quiz: project.quiz
          }
        };
        const bundleContent = JSON.stringify(bundle, null, 2);
        const blob = new Blob([bundleContent], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${slugify(project.title)}-bundle.json`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        break;
      }
      default: {
        toast.error(`Download for '${type}' is not yet implemented.`);
        break;
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading project...</p>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
          <Link to="/dashboard" className="text-purple-600 hover:text-purple-700 font-semibold">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  // Get content in current language with safety checks
  let currentSlides = [];
  let currentQuiz = [];
  let currentScript = '';
  
  try {
    currentSlides = getCurrentSlides() || [];
    currentQuiz = getCurrentQuiz() || [];
    currentScript = getCurrentScript() || '';
  } catch (error) {
    console.error('Error getting current content:', error);
    // Use fallbacks
    currentSlides = project?.slides || [];
    currentQuiz = project?.quiz || [];
    currentScript = project?.script || '';
  }

  // Debug log
  console.log('ProjectView render:', {
    projectId: project?.id,
    title: project?.title,
    status: project?.status,
    hasScript: !!currentScript,
    scriptLength: currentScript?.length,
    slidesCount: currentSlides?.length,
    quizCount: currentQuiz?.length,
    currentLanguage,
    availableLanguages: project?.languages
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* System Status Warning */}
        {systemStatus.tts === 'browser' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg"
          >
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-yellow-800 mb-1">
                  Limited Audio Quality
                </h3>
                <p className="text-sm text-yellow-700">
                  Using browser text-to-speech. Audio quality may vary by system.
                  For professional quality, configure Google Cloud TTS API key.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link to="/dashboard" className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold mb-4">
            ← Back to Dashboard
          </Link>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
                  {project.title}
                </h1>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-semibold">
                    <Globe className="w-4 h-4" />
                    {project.languages?.length || 0} Languages
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold capitalize">
                    <Award className="w-4 h-4" />
                    {project.difficulty}
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    {project.status}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all duration-300"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
                <button
                  onClick={() => handleDownload('bundle')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Download className="w-5 h-5" />
                  Download All
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Player */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
            >
              {/* Slides Display Area with Audio */}
              <div className="relative bg-gradient-to-br from-primary-600 via-accent-500 to-primary-700 aspect-video flex items-center justify-center p-12 overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                </div>

                {currentSlides && currentSlides.length > 0 ? (
                  <div className="text-white w-full h-full flex flex-col justify-center animate-fade-in relative z-10">
                    <motion.div
                      key={`${currentSlide}-${currentLanguage}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full h-full flex flex-col justify-center"
                    >
                      {/* Slide Icon/Image */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="mb-6 flex justify-center"
                      >
                        {currentSlide === 0 ? (
                          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                            <Sparkles className="w-12 h-12" />
                          </div>
                        ) : currentSlide === currentSlides.length - 1 ? (
                          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                            <Award className="w-12 h-12" />
                          </div>
                        ) : (
                          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                            <BookOpen className="w-12 h-12" />
                          </div>
                        )}
                      </motion.div>

                      {/* Slide Title */}
                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold mb-10 text-center drop-shadow-lg"
                      >
                        {currentSlides[currentSlide]?.title}
                      </motion.h2>

                      {/* Slide Content */}
                      <ul className="space-y-5 text-2xl max-w-4xl mx-auto">
                        {currentSlides[currentSlide]?.content.map((point, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + idx * 0.15 }}
                            className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-white/30 rounded-full flex items-center justify-center mt-1">
                              <span className="text-sm font-bold">{idx + 1}</span>
                            </div>
                            <span className="leading-relaxed">{point}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Audio indicator */}
                      {audioPlaying && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute top-6 right-6 flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
                        >
                          <div className="flex gap-1">
                            <motion.div
                              animate={{ height: [8, 16, 8] }}
                              transition={{ repeat: Infinity, duration: 0.6 }}
                              className="w-1 bg-white rounded-full"
                            />
                            <motion.div
                              animate={{ height: [8, 20, 8] }}
                              transition={{ repeat: Infinity, duration: 0.6, delay: 0.1 }}
                              className="w-1 bg-white rounded-full"
                            />
                            <motion.div
                              animate={{ height: [8, 12, 8] }}
                              transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                              className="w-1 bg-white rounded-full"
                            />
                          </div>
                          <span className="text-sm font-medium">Speaking...</span>
                        </motion.div>
                      )}
                    </motion.div>

                    {/* Navigation Controls */}
                    <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-6">
                      <button
                        onClick={previousSlide}
                        disabled={currentSlide === 0}
                        className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all font-semibold flex items-center gap-2"
                      >
                        ← Previous
                      </button>
                      <div className="px-6 py-3 bg-white/30 backdrop-blur-sm rounded-xl font-bold text-lg">
                        {currentSlide + 1} / {currentSlides.length}
                      </div>
                      <button
                        onClick={nextSlide}
                        disabled={currentSlide === currentSlides.length - 1}
                        className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all font-semibold flex items-center gap-2"
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-white p-8 relative z-10">
                    <Sparkles className="w-20 h-20 mx-auto mb-4 opacity-50" />
                    <p className="text-xl font-bold mb-2">AI-Generated Presentation</p>
                    <p className="text-sm opacity-75">Slides created from your research paper</p>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={togglePlayPause}
                      className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-300"
                    >
                      {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </button>

                    <button
                      onClick={toggleMute}
                      className="w-10 h-10 bg-gray-100 text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all duration-300"
                    >
                      {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>

                    <div className="text-sm font-mono text-gray-600">
                      00:00 / 05:30
                    </div>
                  </div>

                  {/* Language & Voice Controls */}
                  <div className="flex flex-wrap items-center gap-4">
                    {/* Language Switcher */}
                    <div className="flex items-center gap-2">
                      <Languages className="w-5 h-5 text-gray-600" />
                      <select
                        value={currentLanguage}
                        onChange={(e) => {
                          handleLanguageChange(e.target.value)
                          toast.success(`Switched to ${e.target.options[e.target.selectedIndex].text}`)
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-900 font-semibold rounded-xl border-2 border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        {project.languages?.map(lang => (
                          <option key={lang} value={lang}>
                            {lang.toUpperCase()}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Voice Gender Selector */}
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-gray-600" />
                      <select
                        value={voiceGender}
                        onChange={(e) => {
                          setVoiceGender(e.target.value)
                          window.speechSynthesis.cancel()
                          if (playing) {
                            setTimeout(() => speakSlide(currentSlide), 100)
                          }
                          toast.success(`Voice: ${e.target.value === 'female' ? 'Female 👩' : 'Male 👨'}`)
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-900 font-semibold rounded-xl border-2 border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      >
                        <option value="female">👩 Female Voice</option>
                        <option value="male">👨 Male Voice</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-blue-600 w-1/3"></div>
                </div>
              </div>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
            >
              {/* Tab Headers */}
              <div className="flex border-b border-gray-200 overflow-x-auto">
                {[
                  { id: 'podcast', label: 'Podcast', icon: Headphones },
                  { id: 'overview', label: 'Overview', icon: BookOpen },
                  { id: 'transcript', label: 'Transcript', icon: FileText },
                  { id: 'quiz', label: 'Quiz', icon: CheckCircle2 },
                  { id: 'stats', label: 'Stats', icon: BarChart3 }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all duration-300 whitespace-nowrap ${activeTab === tab.id
                      ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                      : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                      }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeTab === 'podcast' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                          <Headphones className="w-7 h-7 text-purple-600" />
                          Podcast: Paper to Audio
                        </h3>
                        <p className="text-gray-600">
                          Listen to this research paper as an engaging podcast in your selected language
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownload('podcast')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 font-semibold rounded-lg hover:bg-purple-200 transition-all duration-300"
                      >
                        <Download className="w-4 h-4" />
                        Download Audio
                      </button>
                    </div>

                    {/* Podcast Player Card */}
                    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border-2 border-purple-200">
                      <div className="flex flex-col md:flex-row items-center gap-8">
                        {/* Podcast Artwork */}
                        <div className="flex-shrink-0">
                          <div className="w-48 h-48 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center">
                            <div className="text-center text-white">
                              <Mic className="w-20 h-20 mx-auto mb-3" />
                              <p className="text-sm font-semibold">PaerPodcast</p>
                              <p className="text-xs opacity-75">{currentLanguage.toUpperCase()}</p>
                            </div>
                          </div>
                        </div>

                        {/* Podcast Info & Controls */}
                        <div className="flex-1 w-full">
                          <h4 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h4>
                          <p className="text-gray-600 mb-4">
                            {project.description || 'AI-generated podcast from research paper'}
                          </p>

                          {/* Podcast Stats */}
                          <div className="flex flex-wrap gap-4 mb-6">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>~5-7 minutes</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Languages className="w-4 h-4" />
                              <span>{currentLanguage.toUpperCase()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <User className="w-4 h-4" />
                              <span>{voiceGender === 'female' ? 'Female Voice' : 'Male Voice'}</span>
                            </div>
                          </div>

                          {/* Play Controls */}
                          <div className="flex items-center gap-4">
                            <button
                              onClick={togglePlayPause}
                              className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                            >
                              {playing ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
                            </button>

                            <button
                              onClick={toggleMute}
                              className="w-12 h-12 bg-white text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-300 shadow-md"
                            >
                              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                            </button>

                            {audioPlaying && (
                              <div className="flex items-center gap-2 text-purple-600">
                                <div className="flex gap-1">
                                  <motion.div
                                    animate={{ height: [12, 24, 12] }}
                                    transition={{ repeat: Infinity, duration: 0.6 }}
                                    className="w-1 bg-purple-600 rounded-full"
                                  />
                                  <motion.div
                                    animate={{ height: [12, 32, 12] }}
                                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.1 }}
                                    className="w-1 bg-purple-600 rounded-full"
                                  />
                                  <motion.div
                                    animate={{ height: [12, 20, 12] }}
                                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                                    className="w-1 bg-purple-600 rounded-full"
                                  />
                                </div>
                                <span className="text-sm font-semibold">Playing...</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Podcast Script Preview */}
                    <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
                      <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-purple-600" />
                        Podcast Script
                      </h4>
                      <div className="prose prose-sm max-w-none">
                        <div className="text-gray-700 leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto">
                          {currentScript || 'Podcast script will appear here...'}
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Sparkles className="w-5 h-5 text-green-600" />
                          <span className="font-semibold text-gray-900">AI-Generated</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Automatically created from research paper
                        </p>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Globe className="w-5 h-5 text-blue-600" />
                          <span className="font-semibold text-gray-900">Multilingual</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Available in {project.languages?.length || 0} languages
                        </p>
                      </div>

                      <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Headphones className="w-5 h-5 text-purple-600" />
                          <span className="font-semibold text-gray-900">Accessible</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Listen anytime, anywhere
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">About This Project</h3>
                      <p className="text-gray-600 leading-relaxed">
                        This AI-generated content transforms the research paper into an engaging,
                        multilingual learning experience. The content includes conversational podcasts,
                        video presentations with auto-generated slides, and interactive quizzes.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Globe className="w-5 h-5 text-purple-600" />
                          <span className="font-semibold text-gray-900">Languages</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {project.languages?.join(', ').toUpperCase() || 'N/A'}
                        </p>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Clock className="w-5 h-5 text-blue-600" />
                          <span className="font-semibold text-gray-900">Duration</span>
                        </div>
                        <p className="text-sm text-gray-600">~5-7 minutes</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'transcript' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900">Full Transcript</h3>
                      <button
                        onClick={() => handleDownload('transcript')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 font-semibold rounded-lg hover:bg-purple-200 transition-all duration-300"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>

                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {currentScript ? (
                        <div className="p-6 bg-gradient-light rounded-xl border border-primary-200">
                          <div className="prose prose-lg max-w-none">
                            <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                              {currentScript}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-12 text-gray-500">
                          <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p>No transcript available</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'quiz' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900">Test Your Knowledge</h3>
                      {quizSubmitted && (
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 font-bold rounded-full">
                          <Award className="w-5 h-5" />
                          Score: {score}/{currentQuiz.length}
                        </div>
                      )}
                    </div>

                    {currentQuiz.map((question, qIndex) => (
                      <div key={question.id} className="p-6 bg-gray-50 rounded-2xl border-2 border-gray-200">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                            {qIndex + 1}
                          </div>
                          <p className="text-lg font-semibold text-gray-900">{question.question}</p>
                        </div>

                        <div className="space-y-3 ml-11">
                          {question.options.map((option, oIndex) => {
                            const isSelected = quizAnswers[question.id] === oIndex
                            const isCorrect = question.correct === oIndex
                            const showResult = quizSubmitted

                            return (
                              <button
                                key={oIndex}
                                onClick={() => handleQuizAnswer(question.id, oIndex)}
                                disabled={quizSubmitted}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${showResult && isCorrect
                                  ? 'border-green-500 bg-green-50'
                                  : showResult && isSelected && !isCorrect
                                    ? 'border-red-500 bg-red-50'
                                    : isSelected
                                      ? 'border-purple-500 bg-purple-50'
                                      : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50'
                                  } ${quizSubmitted ? 'cursor-default' : 'cursor-pointer'}`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-medium text-gray-900">{option}</span>
                                  {showResult && isCorrect && (
                                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                                  )}
                                  {showResult && isSelected && !isCorrect && (
                                    <XCircle className="w-5 h-5 text-red-600" />
                                  )}
                                </div>
                              </button>
                            )
                          })}
                        </div>

                        {quizSubmitted && (
                          <div className="mt-4 ml-11 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                            <p className="text-sm text-blue-900">
                              <strong>Explanation:</strong> {question.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}

                    {!quizSubmitted && (
                      <button
                        onClick={handleQuizSubmit}
                        disabled={Object.keys(quizAnswers).length !== currentQuiz.length}
                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Quiz
                      </button>
                    )}
                  </div>
                )}

                {activeTab === 'stats' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Project Statistics</h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl border border-purple-200">
                        <div className="text-3xl font-black text-purple-600 mb-2">{project.progress}%</div>
                        <div className="text-sm font-semibold text-gray-700">Completion Rate</div>
                      </div>

                      <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
                        <div className="text-3xl font-black text-green-600 mb-2">{project.languages?.length || 0}</div>
                        <div className="text-sm font-semibold text-gray-700">Languages Generated</div>
                      </div>

                      <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
                        <div className="text-3xl font-black text-blue-600 mb-2">~7min</div>
                        <div className="text-sm font-semibold text-gray-700">Content Duration</div>
                      </div>

                      <div className="p-6 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl border border-orange-200">
                        <div className="text-3xl font-black text-orange-600 mb-2">3</div>
                        <div className="text-sm font-semibold text-gray-700">Quiz Questions</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Download Options */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Options
              </h3>

              <div className="space-y-3">
                {[
                  { label: 'Audio (MP3)', icon: '🎵', type: 'audio' },
                  { label: 'Video (MP4)', icon: '🎥', type: 'video' },
                  { label: 'Transcript (PDF)', icon: '📄', type: 'transcript' },
                  { label: 'Slides (PPT)', icon: '📊', type: 'slides' },
                  { label: 'Complete Bundle', icon: '📦', type: 'bundle' }
                ].map((item) => (
                  <button
                    key={item.type}
                    onClick={() => handleDownload(item.type)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-xl transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-semibold text-gray-900">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl shadow-xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5" />
                <h3 className="text-lg font-bold">AI-Generated Content</h3>
              </div>

              <p className="text-sm text-white/90 mb-4">
                This content was automatically generated using advanced AI technology,
                including GPT-4 for script generation and neural TTS for voice synthesis.
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Natural conversations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Auto-generated slides</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Interactive quizzes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Multi-language support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectView
