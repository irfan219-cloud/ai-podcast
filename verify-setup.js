#!/usr/bin/env node

/**
 * PaerPodcast Setup Verification Script
 * Checks if all required files and dependencies are in place
 */

import { existsSync } from 'fs';
import { join } from 'path';

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  header: (msg) => console.log(`\n${colors.bold}${colors.blue}${msg}${colors.reset}\n`)
};

let errors = 0;
let warnings = 0;

function checkFile(path, description) {
  if (existsSync(path)) {
    log.success(`${description}`);
    return true;
  } else {
    log.error(`${description} - Missing: ${path}`);
    errors++;
    return false;
  }
}

function checkDirectory(path, description) {
  if (existsSync(path)) {
    log.success(`${description}`);
    return true;
  } else {
    log.warning(`${description} - Missing: ${path}`);
    warnings++;
    return false;
  }
}

console.log(`
${colors.bold}${colors.blue}
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🎧 PAERPODCAST - SETUP VERIFICATION                ║
║   Checking if everything is ready for launch...      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
${colors.reset}
`);

// Check Frontend Files
log.header('📱 Frontend Files');
checkFile('frontend/package.json', 'Frontend package.json');
checkFile('frontend/index.html', 'Frontend index.html');
checkFile('frontend/vite.config.js', 'Vite configuration');
checkFile('frontend/tailwind.config.js', 'Tailwind configuration');
checkFile('frontend/postcss.config.js', 'PostCSS configuration');
checkFile('frontend/src/main.jsx', 'Main entry point');
checkFile('frontend/src/App.jsx', 'App component');
checkFile('frontend/src/index.css', 'Global styles');
checkFile('frontend/src/App.css', 'App styles');
checkFile('frontend/src/components/Navbar.jsx', 'Navbar component');
checkFile('frontend/src/pages/HomePage.jsx', 'HomePage component');
checkFile('frontend/src/pages/CreateProject.jsx', 'CreateProject component');
checkFile('frontend/src/pages/ProjectDashboard.jsx', 'ProjectDashboard component');
checkFile('frontend/src/pages/ProjectView.jsx', 'ProjectView component');
checkFile('frontend/src/pages/ImpactDashboard.jsx', 'ImpactDashboard component');

// Check Backend Files
log.header('⚙️  Backend Files');
checkFile('backend/package.json', 'Backend package.json');
checkFile('backend/server.js', 'Server entry point');
checkFile('backend/routes/upload.js', 'Upload routes');
checkFile('backend/routes/projects.js', 'Projects routes');
checkFile('backend/routes/ai.js', 'AI routes');
checkFile('backend/routes/analytics.js', 'Analytics routes');
checkFile('backend/services/aiService.js', 'AI service');
checkFile('backend/models/Project.js', 'Project model');
checkFile('backend/utils/logger.js', 'Logger utility');
checkFile('backend/utils/storage.js', 'Storage utility');

// Check Configuration
log.header('⚙️  Configuration Files');
checkFile('package.json', 'Root package.json');
checkFile('.env', 'Environment variables');
checkFile('.gitignore', 'Git ignore file');

// Check Documentation
log.header('📚 Documentation');
checkFile('README.md', 'README documentation');
checkFile('HACKATHON_ROADMAP.md', 'Hackathon roadmap');
checkFile('IMPLEMENTATION_COMPLETE.md', 'Implementation summary');
checkFile('FINAL_SETUP.md', 'Final setup guide');

// Check Directories
log.header('📁 Required Directories');
checkDirectory('frontend/src/components', 'Components directory');
checkDirectory('frontend/src/pages', 'Pages directory');
checkDirectory('backend/routes', 'Routes directory');
checkDirectory('backend/services', 'Services directory');
checkDirectory('backend/models', 'Models directory');
checkDirectory('backend/utils', 'Utils directory');

// Check Dependencies
log.header('📦 Dependencies Check');
if (existsSync('node_modules')) {
  log.success('Root dependencies installed');
} else {
  log.warning('Root dependencies not installed - Run: npm install');
  warnings++;
}

if (existsSync('frontend/node_modules')) {
  log.success('Frontend dependencies installed');
} else {
  log.warning('Frontend dependencies not installed - Run: cd frontend && npm install');
  warnings++;
}

if (existsSync('backend/node_modules')) {
  log.success('Backend dependencies installed');
} else {
  log.warning('Backend dependencies not installed - Run: cd backend && npm install');
  warnings++;
}

// Summary
console.log(`
${colors.bold}${colors.blue}
╔═══════════════════════════════════════════════════════╗
║                    VERIFICATION SUMMARY                ║
╚═══════════════════════════════════════════════════════╝
${colors.reset}
`);

if (errors === 0 && warnings === 0) {
  console.log(`${colors.green}${colors.bold}
✅ ALL CHECKS PASSED!

Your PaerPodcast platform is ready to launch! 🚀

Next steps:
1. Run: npm run dev
2. Open: http://localhost:3000
3. Start demoing!

${colors.reset}`);
} else {
  if (errors > 0) {
    console.log(`${colors.red}${colors.bold}
❌ ${errors} ERROR(S) FOUND

Please fix the missing files before launching.
${colors.reset}`);
  }
  
  if (warnings > 0) {
    console.log(`${colors.yellow}${colors.bold}
⚠️  ${warnings} WARNING(S) FOUND

Install missing dependencies:
- npm install (root)
- cd frontend && npm install
- cd backend && npm install

${colors.reset}`);
  }
}

console.log(`
${colors.blue}For help, check:
- README.md
- FINAL_SETUP.md
- HACKATHON_ROADMAP.md
${colors.reset}
`);

process.exit(errors > 0 ? 1 : 0);
