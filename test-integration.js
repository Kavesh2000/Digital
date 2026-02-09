const http = require('http');

const testData = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Test Integration',
  message: 'Testing ticketing system integration',
  privacyAccept: true
};

const jsonData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/submit-contact',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(jsonData)
  }
};

console.log('📤 Submitting test contact form...');
console.log('Payload:', testData);

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('\n✅ Response received:');
    console.log('Status:', res.statusCode);
    try {
      const parsed = JSON.parse(body);
      console.log('Body:', JSON.stringify(parsed, null, 2));
    } catch (e) {
      console.log('Body:', body);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Error:', error.message);
});

req.write(jsonData);
req.end();
