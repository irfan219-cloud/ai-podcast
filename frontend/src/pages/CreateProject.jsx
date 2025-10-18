import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, Globe, User, Sparkles, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateProject = () => {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'intermediate',
    persona: 'professor',
    languages: []
  });

  const languages = [
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
    { code: 'as', name: 'Assamese', native: 'অসমীয়া' },
    { code: 'ur', name: 'Urdu', native: 'اردو' }
  ];

  const personas = [
    { id: 'professor', name: 'Professor', desc: 'Formal, detailed explanations', icon: '👨‍🏫' },
    { id: 'storyteller', name: 'Storyteller', desc: 'Engaging narratives', icon: '📖' },
    { id: 'casual', name: 'Casual', desc: 'Friendly, conversational', icon: '😊' },
    { id: 'debate', name: 'Debate', desc: 'Multiple perspectives', icon: '💭' }
  ];

  const difficulties = [
    { id: 'beginner', name: 'Beginner', desc: 'Simple language, analogies' },
    { id: 'intermediate', name: 'Intermediate', desc: 'Technical with explanations' },
    { id: 'expert', name: 'Expert', desc: 'Full academic rigor' }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
        if (!formData.title) {
          setFormData(prev => ({ ...prev, title: droppedFile.name.replace('.pdf', '') }));
        }
      } else {
        toast.error('Please upload a PDF file');
      }
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        if (!formData.title) {
          setFormData(prev => ({ ...prev, title: selectedFile.name.replace('.pdf', '') }));
        }
      } else {
        toast.error('Please upload a PDF file');
      }
    }
  };

  const toggleLanguage = (code) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(code)
        ? prev.languages.filter(l => l !== code)
        : [...prev.languages, code]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error('Please upload a PDF file');
      return;
    }

    if (formData.languages.length === 0) {
      toast.error('Please select at least one language');
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading('Uploading and processing your paper...');

    try {
      console.log('Starting upload...', {
        file: file.name,
        title: formData.title,
        languages: formData.languages
      });

      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('title', formData.title);
      uploadFormData.append('description', formData.description);
      uploadFormData.append('difficulty', formData.difficulty);
      uploadFormData.append('persona', formData.persona);
      uploadFormData.append('languages', JSON.stringify(formData.languages));

      console.log('Sending request to backend...');
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: uploadFormData
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      toast.dismiss(loadingToast);

      if (response.ok) {
        toast.success('Project created! Processing in background...');
        console.log('Navigating to dashboard...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        toast.error(data.error || 'Failed to create project');
        console.error('Server error:', data);
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('Upload error:', error);
      toast.error(`Failed to upload file: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Create New Project</h1>
          <p className="text-xl text-gray-600">Transform your research paper into engaging multimedia content</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* File Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <Upload className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">Upload Research Paper</h2>
            </div>

            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                dragActive
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-primary-400 bg-gray-50'
              }`}
            >
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                {file ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText className="w-12 h-12 text-green-400" />
                    <div className="text-left">
                      <p className="text-white font-semibold">{file.name}</p>
                      <p className="text-gray-400 text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="w-16 h-16 mx-auto mb-4 text-primary-400" />
                    <p className="text-gray-900 text-lg mb-2 font-semibold">Drop your PDF here or click to browse</p>
                    <p className="text-gray-500">Supports PDF files up to 50MB</p>
                  </>
                )}
              </label>
            </div>
          </motion.div>

          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">Project Details</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-900 font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Enter project title"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2">Description (Optional)</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 h-24 resize-none"
                  placeholder="Brief description of the research"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-3">Difficulty Level</label>
                <div className="grid grid-cols-3 gap-4">
                  {difficulties.map(diff => (
                    <button
                      key={diff.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, difficulty: diff.id }))}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.difficulty === diff.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 bg-gray-50 hover:border-primary-300'
                      }`}
                    >
                      <div className="text-gray-900 font-semibold mb-1">{diff.name}</div>
                      <div className="text-gray-600 text-sm">{diff.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Persona */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">AI Host Persona</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {personas.map(persona => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, persona: persona.id }))}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.persona === persona.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 bg-gray-50 hover:border-primary-300'
                  }`}
                >
                  <div className="text-4xl mb-2">{persona.icon}</div>
                  <div className="text-gray-900 font-semibold mb-1">{persona.name}</div>
                  <div className="text-gray-600 text-xs">{persona.desc}</div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">Select Languages</h2>
              <span className="ml-auto text-primary-600 font-semibold">
                {formData.languages.length} selected
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => toggleLanguage(lang.code)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.languages.includes(lang.code)
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 bg-gray-50 hover:border-primary-300'
                  }`}
                >
                  <div className="text-gray-900 font-semibold mb-1">{lang.name}</div>
                  <div className="text-primary-600 text-sm">{lang.native}</div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center"
          >
            <button
              type="submit"
              disabled={loading}
              className="px-12 py-4 bg-gradient-primary text-white rounded-xl font-bold text-lg shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Content
                </>
              )}
            </button>
          </motion.div>
        </form>
      </div>
    </div>
  );
};

export default CreateProject;
