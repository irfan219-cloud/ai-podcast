// Quick test to verify backend is working
console.log('Testing backend...\n');

async function testBackend() {
  try {
    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch('http://localhost:5000/health');
    if (healthResponse.ok) {
      const health = await healthResponse.json();
      console.log('✓ Health check passed:', health.status);
    } else {
      console.log('✗ Health check failed');
      return;
    }

    // Test 2: Upload test endpoint
    console.log('\n2. Testing upload endpoint...');
    const uploadTestResponse = await fetch('http://localhost:5000/api/upload/test');
    if (uploadTestResponse.ok) {
      const uploadTest = await uploadTestResponse.json();
      console.log('✓ Upload endpoint working:', uploadTest.message);
    } else {
      console.log('✗ Upload endpoint failed');
      return;
    }

    // Test 3: Projects endpoint
    console.log('\n3. Testing projects endpoint...');
    const projectsResponse = await fetch('http://localhost:5000/api/projects');
    if (projectsResponse.ok) {
      const projects = await projectsResponse.json();
      console.log('✓ Projects endpoint working. Total projects:', projects.length);
    } else {
      console.log('✗ Projects endpoint failed');
      return;
    }

    console.log('\n✅ All backend tests passed!');
    console.log('\nBackend is ready. You can now try uploading a PDF.');
    
  } catch (error) {
    console.log('\n❌ Backend test failed:', error.message);
    console.log('\nMake sure backend is running:');
    console.log('  cd backend');
    console.log('  node server.js');
  }
}

testBackend();
