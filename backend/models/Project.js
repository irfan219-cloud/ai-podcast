import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory storage (for demo purposes)
// In production, use a real database
let projects = [];

// Load projects from file if exists
const STORAGE_FILE = path.join(__dirname, '../data/projects.json');

function loadProjects() {
  try {
    const dataDir = path.join(__dirname, '../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    if (fs.existsSync(STORAGE_FILE)) {
      const data = fs.readFileSync(STORAGE_FILE, 'utf8');
      projects = JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading projects:', error);
    projects = [];
  }
}

function saveProjects() {
  try {
    const dataDir = path.join(__dirname, '../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(projects, null, 2));
  } catch (error) {
    console.error('Error saving projects:', error);
  }
}

// Initialize
loadProjects();

class Project {
  static create(data) {
    const project = {
      id: uuidv4(),
      title: data.title,
      description: data.description || '',
      difficulty: data.difficulty || 'intermediate',
      persona: data.persona || 'professor',
      languages: data.languages || [],
      filePath: data.filePath,
      fileName: data.fileName,
      extractedText: data.extractedText,
      status: data.status || 'pending',
      progress: 0,
      summary: null,
      script: null,
      quiz: null,
      slides: null,
      translations: {}, // Store translations for each language
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: null,
      error: null
    };

    projects.push(project);
    saveProjects();
    return project;
  }

  static findAll() {
    return projects.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateB - dateA;
    });
  }

  static findById(id) {
    return projects.find(p => p.id === id);
  }

  static update(id, updates) {
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return null;

    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    saveProjects();
    return projects[index];
  }

  static delete(id) {
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return false;

    // Delete associated file
    const project = projects[index];
    if (project.filePath && fs.existsSync(project.filePath)) {
      try {
        fs.unlinkSync(project.filePath);
      } catch (error) {
        console.error('Error deleting file:', error);
      }
    }

    projects.splice(index, 1);
    saveProjects();
    return true;
  }

  static getStats() {
    return {
      total: projects.length,
      completed: projects.filter(p => p.status === 'completed').length,
      processing: projects.filter(p => p.status === 'processing').length,
      failed: projects.filter(p => p.status === 'failed').length,
      totalLanguages: projects.reduce((acc, p) => acc + (p.languages?.length || 0), 0)
    };
  }
}

export default Project;
