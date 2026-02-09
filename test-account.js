const http = require('http');

const testData = {
  fullName: 'Test Applicant',
  email: 'test@example.com',
  phone: '+254712345678',
  dob: '1990-01-01',
  nationality: 'Kenyan',
  address: '123 Main Street',
  city: 'Nairobi',
  state: 'Nairobi',
  zipcode: '00100',
  country: 'Kenya',
  accountType: 'savings',
  occupation: 'Engineer',
  annualIncome: 500000,
  idType: 'national_id',
  idNumber: '12345678',
  termsAccept: true,
  privacyAccept: true,
  dataConsent: true
};

const jsonData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/submit-account',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(jsonData)
  }
};

console.log('📤 Submitting test ACCOUNT OPENING form...');
console.log('Expected: Ticket should be created in Branch Portal\n');

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('✅ Response received:');
    console.log('Status Code:', res.statusCode);
    try {
      const parsed = JSON.parse(body);
      console.log('Response:', JSON.stringify(parsed, null, 2));
    } catch (e) {
      console.log('Body:', body);
    }
    console.log('\n📋 Check ticketing system for new ticket in Branch Portal');
  });
});

req.on('error', (error) => {
  console.error('❌ Error:', error.message);
});

req.write(jsonData);
req.end();
