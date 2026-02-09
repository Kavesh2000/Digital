# Bank Website - Official Banking Portal

A secure, professional bank website with online application forms for account opening and loan requests. All form submissions are sent directly to designated bank email inboxes for processing.

## Features

### 🏠 Pages
- **Home Page** - Welcome section with service highlights and quick access links
- **Account Opening Page** - Comprehensive form for opening savings, checking, or business accounts
- **Loan Request Page** - Detailed loan application for various loan types
- **Contact Page** - Contact information and support form

### 🔐 Security & Validation
- Client-side form validation with real-time feedback
- Server-side validation for all submissions
- Secure email configuration with SMTP authentication
- CORS protection
- Input sanitization and validation

### 📧 Email Integration
- Formatted HTML emails with applicant information
- Automated submission to Bank email inboxes
- Reply-to field set to applicant email for easy communication
- Detailed application summaries in email format

### 🎨 Design Features
- Responsive design (mobile, tablet, desktop)
- Professional gradient backgrounds
- Smooth animations and transitions
- Accessible form layouts
- User-friendly interface

## Project Structure

```
bank-website/
├── public/                  # Frontend files
│   ├── index.html          # Home page
│   ├── account-opening.html # Account opening form
│   ├── loan-request.html   # Loan request form
│   ├── contact.html        # Contact form
│   ├── styles.css          # Global styles
│   └── form-handler.js     # Form validation & submission
├── src/
│   └── server.js           # Express backend server
├── package.json            # Node dependencies
├── .env.example            # Environment variables template
└── README.md               # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- SMTP email account (Gmail, Outlook, etc.)

### Steps

1. **Clone/Download the project**
   ```
   cd c:\Users\Admin\Desktop\DIGITAL
   ```

2. **Install dependencies**
   ```
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your email configuration:
     ```
     SMTP_HOST=smtp.gmail.com
     SMTP_PORT=587
     SMTP_USER=your-email@gmail.com
     SMTP_PASSWORD=your-app-password
     ACCOUNT_EMAIL=accountopening@bank.com
     LOAN_EMAIL=loanrequests@bank.com
     CONTACT_EMAIL=contact@bank.com
     PORT=3000
     ```

4. **Start the server**
   ```
   npm start
   ```
   Or for development with auto-reload:
   ```
   npm run dev
   ```

5. **Access the website**
   - Open your browser and navigate to `http://localhost:3000`

## Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the 16-character password as `SMTP_PASSWORD` in `.env`

### Other Email Providers
Configure the `SMTP_HOST`, `SMTP_PORT`, and authentication credentials according to your email provider's documentation.

## Form Endpoints

### Account Opening Form
- **Endpoint**: `POST /api/submit-account`
- **Emails to**: `ACCOUNT_EMAIL`
- **Data**: Personal, address, account, and identification information

### Loan Request Form
- **Endpoint**: `POST /api/submit-loan`
- **Emails to**: `LOAN_EMAIL`
- **Data**: Personal, employment, loan details, financial information

### Contact Form
- **Endpoint**: `POST /api/submit-contact`
- **Emails to**: `CONTACT_EMAIL`
- **Data**: Name, email, phone, subject, and message

## Validation Rules

### Account Opening Form
- Full Name: 3-50 characters, letters only
- Email: Valid email format
- Phone: Valid phone number format
- Date of Birth: Must be 18 years or older
- ID Type: Required selection
- ID Number: 5-20 alphanumeric characters
- All required fields must be filled

### Loan Request Form
- Full Name, Email, Phone: Required
- Loan Type: Required selection
- Loan Amount: Must be greater than 0
- Loan Term: Must be between 6-360 months
- Credit Score: Must be between 300-850
- Monthly Income: Must be greater than 0

### Contact Form
- Name, Email, Message: Required fields
- Subject: Required selection

## Deployment

### Option 1: Local Hosting
- Run `npm start` and access via `http://localhost:3000`
- Keep the terminal open while accessing the application

### Option 2: Cloud Deployment
- Deploy to platforms like Heroku, AWS, Railway, or Vercel
- Ensure environment variables are configured in the hosting provider
- Update CORS origins to include your domain

### Option 3: Live File Server
- Use Live Server extension in VS Code
- Frontend files will load, but backend API won't work without Node.js server running

## Email Submission Flow

1. User fills out form on website
2. Form is validated on the client-side
3. Form data is sent to server via POST request
4. Server validates data again
5. Email is composed with formatted HTML
6. Email is sent to designated bank inbox via SMTP
7. User receives success/error message
8. Bank team receives application in their email inbox

## Customization

### Change University Emails
Edit `.env` file:
```
ACCOUNT_EMAIL=your-account-email@bank.com
LOAN_EMAIL=your-loan-email@bank.com
CONTACT_EMAIL=your-contact-email@bank.com
```

### Modify Form Fields
Edit the relevant HTML file in `public/` folder and add corresponding validation rules in `form-handler.js`

### Update Styling
Modify `public/styles.css` to change colors, fonts, and layout

### Change Email Templates
Modify the `emailTemplates` object in `src/server.js` to customize email format and content

## Troubleshooting

### Emails not sending
- Check SMTP credentials in `.env`
- Verify email account has app password enabled
- Check email logs in Node.js console for error messages
- Ensure firewall allows SMTP port (usually 587 or 465)

### Form validation errors
- Check browser console (F12) for JavaScript errors
- Verify required fields are filled correctly
- Check validation patterns in `form-handler.js`

### CORS errors
- Ensure server is running on the configured port
- Add client domain to CORS whitelist in `src/server.js`
- Clear browser cache and retry

## Security Considerations

- Store sensitive credentials (SMTP password) only in `.env` file
- Never commit `.env` file to version control
- Use HTTPS in production
- Implement rate limiting for API endpoints
- Add authentication for admin panel (not included)
- Regular security audits recommended

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review console logs for error messages
3. Verify environment configuration
4. Consult Node.js and Express documentation

## License

This project is provided as-is for banking website purposes.

---

**Last Updated**: February 9, 2026
**Node.js Version**: 14+
**Express Version**: 4.18.2
**Nodemailer Version**: 6.9.7
