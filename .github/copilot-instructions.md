# Bank Website Development - Project Instructions

## Project Overview
Official bank website with secure online application forms for account opening and loan requests. All submissions are sent to designated bank email inboxes.

## Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js with Express.js
- **Email Service**: Nodemailer
- **Middleware**: CORS, Body Parser

## Project Structure
- `public/` - Frontend HTML, CSS, JS files
- `src/server.js` - Express backend server
- `package.json` - Node.js dependencies
- `.env` - Environment configuration
- `README.md` - Documentation

## Key Features Implemented
1. ✅ Responsive design for all screen sizes
2. ✅ Client-side form validation with real-time feedback
3. ✅ Server-side validation for security
4. ✅ Three application forms (Account, Loan, Contact)
5. ✅ HTML email templates with formatted data
6. ✅ CORS protection
7. ✅ Professional UI with gradients and animations

## Setup Instructions

### 1. Install Dependencies
```
npm install
```

### 2. Configure Email
- Edit `.env` file with your SMTP credentials:
  - SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD
  - Bank email addresses for each form type

### 3. Start Server
```
npm start
```
Or for development:
```
npm run dev
```

### 4. Access Website
Open http://localhost:3000 in your browser

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/` | GET | Home page |
| `/api/submit-account` | POST | Account opening form submission |
| `/api/submit-loan` | POST | Loan request form submission |
| `/api/submit-contact` | POST | Contact form submission |
| `/api/health` | GET | Server health check |

## Form Fields

### Account Opening Form
- Personal: Full name, email, phone, DOB, nationality
- Address: Street, city, state, zip, country
- Account: Type, occupation, annual income
- ID: Type and number
- Consent: T&C, privacy policy, data authorization

### Loan Request Form
- Personal: Full name, email, phone, address
- Employment: Employer, job title, years employed, income
- Loan: Type, amount, term, purpose
- Financial: Debts, credit score, down payment
- Collateral: Type and value (if applicable)
- References: Contact information
- Consent: All agreements and authorizations

### Contact Form
- Name, email, phone (optional)
- Subject selection
- Message text
- Privacy policy agreement

## Deployment Checklist
- [ ] Update SMTP credentials in .env
- [ ] Configure bank email addresses
- [ ] Test all form submissions
- [ ] Verify email delivery
- [ ] Configure CORS for production domain
- [ ] Set NODE_ENV=production
- [ ] Deploy to hosting platform
- [ ] Update domain in frontend if needed

## Customization Guide

### Adding New Form
1. Create HTML file in `public/`
2. Add validation rules in `form-handler.js`
3. Create backend endpoint in `src/server.js`
4. Add email template
5. Update navigation links

### Changing Colors
Edit CSS variables in `public/styles.css`:
- `--primary-color`
- `--primary-dark`
- `--accent-color`

### Modifying Email Templates
Edit `emailTemplates` object in `src/server.js` to customize email format and styling.

## Security Notes
- Never commit `.env` file
- Use App Passwords for Gmail (not account password)
- Enable 2FA on email account
- Keep dependencies updated
- Validate all inputs server-side
- Use HTTPS in production
- Implement rate limiting for production

## Troubleshooting

### Emails not sending
- Verify SMTP credentials
- Check email account settings
- Review console for error messages
- Test with `npm start` first

### Form submission errors
- Check browser console (F12)
- Verify server is running
- Check .env configuration
- Review network tab for API responses

### Styling issues
- Clear browser cache
- Check CSS for media queries
- Verify responsive breakpoints
- Test in different browsers

## File Organization

```
DIGITAL/
├── public/
│   ├── index.html
│   ├── account-opening.html
│   ├── loan-request.html
│   ├── contact.html
│   ├── styles.css
│   └── form-handler.js
├── src/
│   └── server.js
├── .github/
│   └── copilot-instructions.md (this file)
├── .env
├── .env.example
├── package.json
└── README.md
```

## Performance Optimization
- Forms load instantly (no heavy libraries)
- CSS is minified and optimized
- JavaScript is vanilla (no frameworks)
- Email templates are HTML5 compatible
- Responsive images optimized

## Browser Support
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- IE: Not supported (modern replacement)

## Production Considerations
1. Move SMTP credentials to secure vault
2. Implement request rate limiting
3. Add logging and monitoring
4. Set up email retry logic
5. Create automated backups
6. Implement HTTPS/SSL
7. Add WAF rules
8. Set up CDN for static files

---

**Project Created**: February 9, 2026
**Maintenance**: Regular security updates recommended
**Support**: Refer to README.md for detailed documentation
