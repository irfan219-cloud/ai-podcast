import { Router } from 'express';
import Project from '../models/Project.js';
import logger from '../utils/logger.js';

const router = Router();

// Get analytics data
router.get('/', async (req, res) => {
  try {
    const projects = Project.findAll();
    
    // Calculate statistics
    const totalProjects = projects.length;
    const completedProjects = projects.filter(p => p.status === 'completed').length;
    const processingProjects = projects.filter(p => p.status === 'processing').length;
    const failedProjects = projects.filter(p => p.status === 'failed').length;
    
    // Language statistics
    const languageStats = {};
    projects.forEach(project => {
      project.languages?.forEach(lang => {
        languageStats[lang] = (languageStats[lang] || 0) + 1;
      });
    });
    
    // Calculate impact metrics
    const totalLanguages = Object.keys(languageStats).length;
    const totalEpisodes = projects.reduce((sum, p) => sum + (p.languages?.length || 0), 0);
    
    // Estimate paper saved (assuming 10 pages per paper, 5 copies printed)
    const papersSaved = totalProjects * 10 * 5;
    
    // Estimate CO2 saved (1 sheet = 5g CO2)
    const co2Saved = (papersSaved * 5) / 1000; // in kg
    
    // Calculate total learning hours (assuming 7 min per episode)
    const learningHours = Math.round((totalEpisodes * 7) / 60);
    
    // Recent activity (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentProjects = projects.filter(p => new Date(p.createdAt) >= sevenDaysAgo);
    
    // Difficulty distribution
    const difficultyStats = {
      beginner: projects.filter(p => p.difficulty === 'beginner').length,
      intermediate: projects.filter(p => p.difficulty === 'intermediate').length,
      expert: projects.filter(p => p.difficulty === 'expert').length
    };
    
    res.json({
      success: true,
      analytics: {
        overview: {
          totalProjects,
          completedProjects,
          processingProjects,
          failedProjects,
          completionRate: totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0
        },
        languages: {
          totalLanguages,
          totalEpisodes,
          distribution: languageStats,
          topLanguages: Object.entries(languageStats)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([lang, count]) => ({ language: lang, count }))
        },
        impact: {
          papersSaved,
          co2SavedKg: co2Saved,
          learningHours,
          usersReached: totalProjects * 10 // Estimate
        },
        difficulty: difficultyStats,
        recentActivity: {
          last7Days: recentProjects.length,
          trend: recentProjects.length > (totalProjects / 4) ? 'up' : 'stable'
        },
        timeline: projects.map(p => ({
          date: p.createdAt,
          status: p.status,
          languages: p.languages?.length || 0
        }))
      }
    });
  } catch (error) {
    logger.error('Failed to fetch analytics:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch analytics' }
    });
  }
});

// Get language-specific analytics
router.get('/languages/:lang', async (req, res) => {
  try {
    const { lang } = req.params;
    const projects = Project.findAll();
    
    const languageProjects = projects.filter(p => 
      p.languages?.includes(lang)
    );
    
    res.json({
      success: true,
      language: lang,
      stats: {
        totalProjects: languageProjects.length,
        completed: languageProjects.filter(p => p.status === 'completed').length,
        processing: languageProjects.filter(p => p.status === 'processing').length
      }
    });
  } catch (error) {
    logger.error('Failed to fetch language analytics:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch language analytics' }
    });
  }
});

export default router;
