// Simple test to verify upload endpoint
import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

async function testUpload() {
  try {
    console.log('🧪 Testing upload endpoint...\n');

    // Check if backend is running
    console.log('1. Checking backend health...');
    const healthResponse = await fetch('http://localhost:5000/health');
    if (!healthResponse.ok) {
      throw new Error('Backend is not running on port 5000');
    }
    const health = await healthResponse.json();
    console.log('✅ Backend is healthy:', health.status);

    // Test upload endpoint (without actual file for now)
    console.log('\n2. Testing upload endpoint structure...');
    const testResponse = await fetch('http://localhost:5000/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });

    console.log('Response status:', testResponse.status);
    const result = await testResponse.json();
    console.log('Response:', result);

    if (testResponse.status === 400 && result.error) {
      console.log('✅ Upload endpoint is working (validation error expected)');
    } else {
      console.log('⚠️  Unexpected response');
    }

    console.log('\n✅ Upload endpoint test complete!');
    console.log('\nTo test with actual PDF:');
    console.log('1. Start the backend: cd backend && node server.js');
    console.log('2. Start the frontend: cd frontend && npm run dev');
    console.log('3. Open http://localhost:3000 and upload a PDF');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure the backend is running:');
    console.log('   cd backend && node server.js');
  }
}

testUpload();
