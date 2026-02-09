const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:5500', 'http://127.0.0.1:5500'],
    credentials: true
}));
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));

// Email configuration
const emailConfig = {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
};

// Create transporter
const transporter = nodemailer.createTransport(emailConfig);

// Email templates
const emailTemplates = {
    account: (data) => ({
        subject: 'New Account Opening Application - Digital Bank',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e40af;">New Account Opening Application</h2>
                <p>A new account opening application has been received.</p>
                
                <h3>Personal Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Full Name:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.fullName}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${data.email}">${data.email}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.phone}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Date of Birth:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.dob}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Nationality:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.nationality}</td>
                    </tr>
                </table>

                <h3>Address Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Address:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.address}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>City:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.city}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>State:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.state}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Zip Code:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.zipcode}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Country:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.country}</td>
                    </tr>
                </table>

                <h3>Account Details</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Account Type:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.accountType}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Occupation:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.occupation}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Annual Income:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">$${parseFloat(data.annualIncome).toLocaleString()}</td>
                    </tr>
                </table>

                <h3>Identification</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>ID Type:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.idType}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>ID Number:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.idNumber}</td>
                    </tr>
                </table>

                <hr style="margin: 2rem 0; border: none; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 0.9rem;">Submitted on: ${new Date().toLocaleString()}</p>
            </div>
        `
    }),

    loan: (data) => ({
        subject: 'New Loan Request Application - Digital Bank',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e40af;">New Loan Request Application</h2>
                <p>A new loan request has been received.</p>

                <h3>Personal Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Full Name:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.fullName}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${data.email}">${data.email}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.phone}</td>
                    </tr>
                </table>

                <h3>Employment Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Employer:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.employerName}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Job Title:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.jobTitle}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Years Employed:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.yearsEmployed}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Monthly Income:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">$${parseFloat(data.monthlyIncome).toLocaleString()}</td>
                    </tr>
                </table>

                <h3>Loan Details</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Loan Type:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.loanType}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Amount Requested:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">$${parseFloat(data.loanAmount).toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Loan Term:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.loanTerm} months</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Purpose:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.loanPurpose}</td>
                    </tr>
                </table>

                <h3>Financial Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Existing Debts:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">$${parseFloat(data.existingDebts).toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Credit Score:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.creditScore}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Down Payment:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">$${parseFloat(data.downPayment || 0).toLocaleString()}</td>
                    </tr>
                </table>

                <hr style="margin: 2rem 0; border: none; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 0.9rem;">Submitted on: ${new Date().toLocaleString()}</p>
            </div>
        `
    }),

    contact: (data) => ({
        subject: `New Contact Form Submission - ${data.subject}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e40af;">New Contact Form Submission</h2>
                
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Name:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${data.email}">${data.email}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.phone || 'Not provided'}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;"><strong>Subject:</strong></td>
                        <td style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">${data.subject}</td>
                    </tr>
                </table>

                <h3>Message</h3>
                <div style="background-color: #f9fafb; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #1e40af;">
                    ${data.message.replace(/\n/g, '<br>')}
                </div>

                <hr style="margin: 2rem 0; border: none; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 0.9rem;">Submitted on: ${new Date().toLocaleString()}</p>
            </div>
        `
    })
};

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Account Opening Submission
app.post('/api/submit-account', async (req, res) => {
    try {
        const data = req.body;

        // Validate required fields
        if (!data.fullName || !data.email || !data.phone) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Create email
        const emailTemplate = emailTemplates.account(data);
        const mailOptions = {
            from: process.env.SMTP_USER,
            to: process.env.ACCOUNT_EMAIL || 'accountopening@bank.com',
            subject: emailTemplate.subject,
            html: emailTemplate.html,
            replyTo: data.email
        };

        // If a selfie (base64 Data URL) was included, decode and attach it
        if (data.selfie) {
            const match = String(data.selfie).match(/^data:(image\/(png|jpeg|jpg));base64,(.+)$/);
            if (match) {
                const mime = match[1];
                const base64Data = match[3];
                const buffer = Buffer.from(base64Data, 'base64');
                const MAX_SIZE = 3 * 1024 * 1024; // 3MB
                if (buffer.length > MAX_SIZE) {
                    return res.status(400).json({ message: 'Selfie image is too large. Please use an image under 3MB.' });
                }
                const ext = mime === 'image/png' ? 'png' : 'jpg';
                mailOptions.attachments = mailOptions.attachments || [];
                mailOptions.attachments.push({
                    filename: `selfie.${ext}`,
                    content: buffer,
                    contentType: mime
                });
            } else {
                console.warn('Invalid selfie data received for account submission');
            }
        }

        // Send email
        await transporter.sendMail(mailOptions);

        return res.status(200).json({
            message: 'Your account opening application has been submitted successfully. We will review and contact you within 2-3 business days.'
        });
    } catch (error) {
        console.error('Error submitting account form:', error);
        return res.status(500).json({ message: 'An error occurred while processing your application.' });
    }
});

// Loan Request Submission
app.post('/api/submit-loan', async (req, res) => {
    try {
        const data = req.body;

        // Validate required fields
        if (!data.fullName || !data.email || !data.loanType || !data.loanAmount) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Create email
        const emailTemplate = emailTemplates.loan(data);
        const mailOptions = {
            from: process.env.SMTP_USER,
            to: process.env.LOAN_EMAIL || 'loanrequests@bank.com',
            subject: emailTemplate.subject,
            html: emailTemplate.html,
            replyTo: data.email
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return res.status(200).json({
            message: 'Your loan request has been submitted successfully. Our loan officer will review your application and contact you within 3-5 business days.'
        });
    } catch (error) {
        console.error('Error submitting loan form:', error);
        return res.status(500).json({ message: 'An error occurred while processing your loan request.' });
    }
});

// Contact Form Submission
app.post('/api/submit-contact', async (req, res) => {
    try {
        const data = req.body;

        // Validate required fields
        if (!data.name || !data.email || !data.message) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Create email
        const emailTemplate = emailTemplates.contact(data);
        const mailOptions = {
            from: process.env.SMTP_USER,
            to: process.env.CONTACT_EMAIL || 'contact@bank.com',
            subject: emailTemplate.subject,
            html: emailTemplate.html,
            replyTo: data.email
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return res.status(200).json({
            message: 'Your message has been sent successfully. We will get back to you shortly.'
        });
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return res.status(500).json({ message: 'An error occurred while sending your message.' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ message: 'An error occurred on the server' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Bank website server is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`SMTP Server: ${process.env.SMTP_HOST}`);
});
