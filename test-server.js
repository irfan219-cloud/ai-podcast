// Quick test to check if server modules load correctly
import('./backend/server.js')
  .then(() => {
    console.log('✅ Server modules loaded successfully');
    setTimeout(() => {
      console.log('✅ Server test complete');
      process.exit(0);
    }, 2000);
  })
  .catch((error) => {
    console.error('❌ Server error:', error.message);
    process.exit(1);
  });
