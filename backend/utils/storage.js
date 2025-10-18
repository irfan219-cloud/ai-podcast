import fs from 'fs';
import path from 'path';
import logger from './logger.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Storage {
  constructor() {
    this.baseDir = path.join(__dirname, '../storage');
    this.ensureDirectories();
  }

  ensureDirectories() {
    const dirs = [
      this.baseDir,
      path.join(this.baseDir, 'uploads'),
      path.join(this.baseDir, 'audio'),
      path.join(this.baseDir, 'video'),
      path.join(this.baseDir, 'slides'),
      path.join(this.baseDir, 'transcripts')
    ];

    dirs.forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        logger.info(`Created directory: ${dir}`);
      }
    });
  }

  getUploadPath(filename) {
    return path.join(this.baseDir, 'uploads', filename);
  }

  getAudioPath(projectId, language) {
    return path.join(this.baseDir, 'audio', `${projectId}_${language}.mp3`);
  }

  getVideoPath(projectId, language) {
    return path.join(this.baseDir, 'video', `${projectId}_${language}.mp4`);
  }

  getSlidesPath(projectId) {
    return path.join(this.baseDir, 'slides', `${projectId}.json`);
  }

  getTranscriptPath(projectId, language) {
    return path.join(this.baseDir, 'transcripts', `${projectId}_${language}.txt`);
  }

  saveFile(filePath, data) {
    try {
      fs.writeFileSync(filePath, data);
      logger.info(`File saved: ${filePath}`);
      return true;
    } catch (error) {
      logger.error(`Error saving file ${filePath}:`, error);
      return false;
    }
  }

  readFile(filePath) {
    try {
      return fs.readFileSync(filePath);
    } catch (error) {
      logger.error(`Error reading file ${filePath}:`, error);
      return null;
    }
  }

  deleteFile(filePath) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        logger.info(`File deleted: ${filePath}`);
        return true;
      }
      return false;
    } catch (error) {
      logger.error(`Error deleting file ${filePath}:`, error);
      return false;
    }
  }

  fileExists(filePath) {
    return fs.existsSync(filePath);
  }

  getFileSize(filePath) {
    try {
      const stats = fs.statSync(filePath);
      return stats.size;
    } catch (error) {
      logger.error(`Error getting file size ${filePath}:`, error);
      return 0;
    }
  }

  cleanupProject(projectId) {
    try {
      const patterns = [
        path.join(this.baseDir, 'audio', `${projectId}_*.mp3`),
        path.join(this.baseDir, 'video', `${projectId}_*.mp4`),
        path.join(this.baseDir, 'slides', `${projectId}.json`),
        path.join(this.baseDir, 'transcripts', `${projectId}_*.txt`)
      ];

      patterns.forEach(pattern => {
        const dir = path.dirname(pattern);
        const filename = path.basename(pattern);
        const regex = new RegExp(filename.replace('*', '.*'));

        if (fs.existsSync(dir)) {
          const files = fs.readdirSync(dir);
          files.forEach(file => {
            if (regex.test(file)) {
              this.deleteFile(path.join(dir, file));
            }
          });
        }
      });

      logger.info(`Cleaned up files for project: ${projectId}`);
      return true;
    } catch (error) {
      logger.error(`Error cleaning up project ${projectId}:`, error);
      return false;
    }
  }
}

const storage = new Storage();

export async function initStorage() {
  storage.ensureDirectories();
  logger.info('Storage initialized');
}

export default storage;
