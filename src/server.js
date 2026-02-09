const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const axios = require('axios');
const PDFDocument = require('pdfkit');
const { Buffer } = require('buffer');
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

// Ticketing system configuration
const ticketingConfig = {
    apiUrl: process.env.TICKETING_API_URL || 'http://localhost:3002/api/tickets',
    apiKey: process.env.TICKETING_API_KEY || 'default_key',
    projectId: process.env.TICKETING_PROJECT_ID || 'onit-bank'
};

// Function to generate PDF from form data
function generatePDF(type, data) {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 40 });
            let buffers = [];

            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => {
                const pdfBuffer = Buffer.concat(buffers);
                resolve(pdfBuffer);
            });

            // Header
            doc.fontSize(20).font('Helvetica-Bold').text('Onit Microfinance Bank', { align: 'center' });
            doc.fontSize(12).font('Helvetica').text('Application Submission', { align: 'center' });
            doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
            doc.moveDown();

            // Title based on type
            let title = '';
            if (type === 'contact') title = 'Contact Form Submission';
            else if (type === 'account') title = 'Account Opening Application';
            else if (type === 'loan') title = 'Loan Request Application';

            doc.fontSize(16).font('Helvetica-Bold').text(title);
            doc.fontSize(10).text(`Submitted: ${new Date().toLocaleString()}`);
            doc.moveDown();

            // Personal Information Section
            doc.fontSize(12).font('Helvetica-Bold').text('Personal Information');
            doc.fontSize(10).font('Helvetica');
            
            if (type === 'contact') {
                doc.text(`Name: ${data.name || 'N/A'}`);
                doc.text(`Email: ${data.email || 'N/A'}`);
                doc.text(`Phone: ${data.phone || 'Not provided'}`);
                doc.text(`Subject: ${data.subject || 'N/A'}`);
                doc.moveDown();
                doc.fontSize(12).font('Helvetica-Bold').text('Message');
                doc.fontSize(10).font('Helvetica').text(data.message || 'N/A', { align: 'left' });
            } else if (type === 'account') {
                doc.text(`Full Name: ${data.fullName || 'N/A'}`);
                doc.text(`Email: ${data.email || 'N/A'}`);
                doc.text(`Phone: ${data.phone || 'N/A'}`);
                doc.text(`Date of Birth: ${data.dob || 'N/A'}`);
                doc.text(`Nationality: ${data.nationality || 'N/A'}`);
                doc.moveDown();

                doc.fontSize(12).font('Helvetica-Bold').text('Address Information');
                doc.fontSize(10).font('Helvetica');
                doc.text(`Address: ${data.address || 'N/A'}`);
                doc.text(`City: ${data.city || 'N/A'}`);
                doc.text(`State: ${data.state || 'N/A'}`);
                doc.text(`Zip Code: ${data.zipcode || 'N/A'}`);
                doc.text(`Country: ${data.country || 'N/A'}`);
                doc.moveDown();

                doc.fontSize(12).font('Helvetica-Bold').text('Account Details');
                doc.fontSize(10).font('Helvetica');
                doc.text(`Account Type: ${data.accountType || 'N/A'}`);
                doc.text(`Occupation: ${data.occupation || 'N/A'}`);
                doc.text(`Annual Income: $${parseFloat(data.annualIncome || 0).toLocaleString()}`);
                doc.moveDown();

                doc.fontSize(12).font('Helvetica-Bold').text('Identification');
                doc.fontSize(10).font('Helvetica');
                doc.text(`ID Type: ${data.idType || 'N/A'}`);
                doc.text(`ID Number: ${data.idNumber || 'N/A'}`);
            } else if (type === 'loan') {
                doc.text(`Full Name: ${data.fullName || 'N/A'}`);
                doc.text(`Email: ${data.email || 'N/A'}`);
                doc.text(`Phone: ${data.phone || 'N/A'}`);
                doc.text(`Address: ${data.address || 'N/A'}`);
                doc.moveDown();

                doc.fontSize(12).font('Helvetica-Bold').text('Employment Information');
                doc.fontSize(10).font('Helvetica');
                doc.text(`Employer: ${data.employerName || 'N/A'}`);
                doc.text(`Job Title: ${data.jobTitle || 'N/A'}`);
                doc.text(`Years Employed: ${data.yearsEmployed || 'N/A'}`);
                doc.text(`Monthly Income: $${parseFloat(data.monthlyIncome || 0).toLocaleString()}`);
                doc.moveDown();

                doc.fontSize(12).font('Helvetica-Bold').text('Loan Details');
                doc.fontSize(10).font('Helvetica');
                doc.text(`Loan Type: ${data.loanType || 'N/A'}`);
                doc.text(`Amount Requested: $${parseFloat(data.loanAmount || 0).toLocaleString()}`);
                doc.text(`Loan Term: ${data.loanTerm || 'N/A'} months`);
                doc.text(`Purpose: ${data.loanPurpose || 'N/A'}`);
                doc.moveDown();

                doc.fontSize(12).font('Helvetica-Bold').text('Financial Information');
                doc.fontSize(10).font('Helvetica');
                doc.text(`Existing Debts: $${parseFloat(data.existingDebts || 0).toLocaleString()}`);
                doc.text(`Credit Score: ${data.creditScore || 'N/A'}`);
                doc.text(`Down Payment: $${parseFloat(data.downPayment || 0).toLocaleString()}`);
            }

            doc.moveDown();
            doc.fontSize(9).font('Helvetica').text('---', { align: 'center' });
            doc.text('This is an automated document generated by Onit Microfinance Bank', { align: 'center' });
            doc.text(`Generated: ${new Date().toISOString()}`, { align: 'center' });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
}

// Function to create ticket in ticketing system
async function createTicket(type, data, portal = 'user') {
    try {
        const ticket = {
            id: `TICK-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
            name: data.name || data.fullName,
            email: data.email,
            fromDept: portal === 'branch' ? 'Branch' : 'User Portal',
            ticketType: type === 'contact' ? 'Query' : 'Request',
            issueType: type === 'contact' ? 'General Inquiry' : (type === 'account' ? 'Account Opening' : 'Loan Inquiry'),
            toDept: type === 'contact' ? 'Customer Service' : (type === 'account' ? 'Operations' : 'Finance'),
            description: type === 'contact' 
                ? `${data.subject}\\n\\n${data.message}`
                : JSON.stringify(data, null, 2),
            status: 'Open',
            priority: type === 'contact' ? 'P4' : 'P3',
            escalated: 'No',
            timestamp: new Date().toISOString(),
            category: 'Request',
            source: 'web-form'
        };

        const response = await axios.post(ticketingConfig.apiUrl, ticket, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${ticketingConfig.apiKey}`
            },
            timeout: 5000
        });

        console.log(`✅ Ticket created (${type}):`, ticket.id);
        return { success: true, ticketId: ticket.id };
    } catch (err) {
        console.error(`❌ Ticket creation failed (${type}):`, err?.response?.data || err.message);
        // Don't throw - allow form submission to continue even if ticketing fails
        return { success: false, error: err.message };
    }
}

// Email templates
const emailTemplates = {
    account: (data) => ({
        subject: `New Account Opening Application - From ${data.fullName}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background-color: #f0f4ff; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 4px solid #1e40af;">
                    <p style="margin: 0; color: #1e40af;"><strong>Submitted by:</strong> ${data.fullName}</p>
                    <p style="margin: 0; color: #1e40af;"><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                    <p style="margin: 0; color: #1e40af;"><strong>Phone:</strong> ${data.phone}</p>
                </div>
                <p>A new account opening application has been received. Please find the complete application details in the attached PDF.</p>
            </div>
        `
    }),

    loan: (data) => ({
        subject: `New Loan Request Application - From ${data.fullName}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background-color: #f0f4ff; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 4px solid #1e40af;">
                    <p style="margin: 0; color: #1e40af;"><strong>Submitted by:</strong> ${data.fullName}</p>
                    <p style="margin: 0; color: #1e40af;"><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                    <p style="margin: 0; color: #1e40af;"><strong>Phone:</strong> ${data.phone}</p>
                </div>
                <p>A new loan request application has been received. Please find the complete application details in the attached PDF.</p>
            </div>
        `
    }),

    contact: (data) => ({
        subject: `New Contact Form Submission - From ${data.name} - ${data.subject}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background-color: #f0f4ff; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 4px solid #1e40af;">
                    <p style="margin: 0; color: #1e40af;"><strong>Submitted by:</strong> ${data.name}</p>
                    <p style="margin: 0; color: #1e40af;"><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                    ${data.phone ? `<p style="margin: 0; color: #1e40af;"><strong>Phone:</strong> ${data.phone}</p>` : ''}
                </div>
                <div style="background-color: #f9fafb; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #1e40af;">
                    ${data.message.replace(/\n/g, '<br>')}
                </div>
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
            to: process.env.ACCOUNT_EMAIL || 'automation@maishabank.com',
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

        // Generate and attach PDF
        try {
            const pdfBuffer = await generatePDF('account', data);
            mailOptions.attachments = mailOptions.attachments || [];
            mailOptions.attachments.push({
                filename: `Account-Opening-${Date.now()}.pdf`,
                content: pdfBuffer,
                contentType: 'application/pdf'
            });
        } catch (pdfErr) {
            console.warn('PDF generation warning (account):', pdfErr.message);
            // Don't fail the submission if PDF generation fails
        }

        // Send email
        await transporter.sendMail(mailOptions);

        // Create ticket in branch portal (asynchronously, don't block response)
        createTicket('account', data, 'branch').catch(err => {
            console.error('Async ticket creation error (account):', err.message);
        });

        return res.status(200).json({
            message: 'Your account opening application has been submitted successfully. We will review and contact you within 2-3 business days.'
        });
    } catch (error) {
        console.error('Error submitting account form:', error.message);
        console.error('SMTP Error Details:', error);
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
            to: process.env.LOAN_EMAIL || 'automation@maishabank.com',
            subject: emailTemplate.subject,
            html: emailTemplate.html,
            replyTo: data.email
        };

        // Generate and attach PDF
        try {
            const pdfBuffer = await generatePDF('loan', data);
            mailOptions.attachments = [{
                filename: `Loan-Request-${Date.now()}.pdf`,
                content: pdfBuffer,
                contentType: 'application/pdf'
            }];
        } catch (pdfErr) {
            console.warn('PDF generation warning (loan):', pdfErr.message);
            // Don't fail the submission if PDF generation fails
        }

        // Send email
        await transporter.sendMail(mailOptions);

        // Create ticket in branch portal (asynchronously, don't block response)
        createTicket('loan', data, 'branch').catch(err => {
            console.error('Async ticket creation error (loan):', err.message);
        });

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
            to: process.env.CONTACT_EMAIL || 'automation@maishabank.com',
            subject: emailTemplate.subject,
            html: emailTemplate.html,
            replyTo: data.email
        };
        // Generate and attach PDF only if attachment is provided
        if (data.attachment) {
            try {
                const pdfBuffer = await generatePDF('contact', data);
                mailOptions.attachments = [{
                    filename: `Contact-Form-${Date.now()}.pdf`,
                    content: pdfBuffer,
                    contentType: 'application/pdf'
                }];
            } catch (pdfErr) {
                console.warn('PDF generation warning (contact):', pdfErr.message);
                // Don't fail the submission if PDF generation fails
            }
        }
        // Send email
        await transporter.sendMail(mailOptions);

        // Create ticket in user portal (asynchronously, don't block response)
        createTicket('contact', data, 'user').catch(err => {
            console.error('Async ticket creation error (contact):', err.message);
        });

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
