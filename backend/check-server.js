import http from 'http';

const checkServer = () => {
  return new Promise((resolve, reject) => {
    const req = http.get('http://localhost:5000/api/health', (res) => {
      if (res.statusCode === 200) {
        resolve(true);
      } else {
        reject(new Error(`Server returned status ${res.statusCode}`));
      }
    });

    req.on('error', (err) => {
      if (err.code === 'ECONNREFUSED') {
        reject(new Error('Backend server is not running on port 5000'));
      } else {
        reject(err);
      }
    });

    req.setTimeout(2000, () => {
      req.destroy();
      reject(new Error('Connection timeout'));
    });
  });
};

checkServer()
  .then(() => {
    console.log('✅ Backend server is running!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Backend server is NOT running!');
    console.error('Error:', err.message);
    console.log('\n💡 To start the backend server, run:');
    console.log('   cd backend');
    console.log('   npm run dev');
    process.exit(1);
  });

