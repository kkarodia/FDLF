// server.js
// Express.js server for handling email API
// Use this if you're not using a serverless platform like Vercel

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Email endpoint
app.post('/api/send-email', async (req, res) => {
  const { name, email, subject, message, recipientEmail } = req.body;

  // Validate required fields
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email to recipient (khadikarodia@gmail.com)
    const recipientMailOptions = {
      from: `"FTR Solutions Website" <${process.env.SMTP_USER}>`,
      to: recipientEmail,
      subject: `New Contact Form Submission: ${subject || 'No Subject'}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #1e40af; margin-bottom: 5px; }
            .value { background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #2563eb; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Contact Form Submission</h1>
              <p>FTR Solutions Website</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">From:</div>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
              </div>
              <div class="field">
                <div class="label">Subject:</div>
                <div class="value">${subject || 'No subject provided'}</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="value">${message.replace(/\n/g, '<br>')}</div>
              </div>
              <div class="footer">
                <p>This email was sent from the FTR Solutions contact form</p>
                <p>Received on ${new Date().toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' })}</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Confirmation email to sender
    const senderMailOptions = {
      from: `"FTR Solutions" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Thank you for contacting FTR Solutions',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .message-box { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #2563eb; }
            .contact-info { background: #e0f2fe; padding: 20px; border-radius: 5px; margin-top: 20px; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank You for Contacting Us!</h1>
              <p>FTR Solutions</p>
            </div>
            <div class="content">
              <p>Dear ${name},</p>
              <p>Thank you for reaching out to FTR Solutions. We have received your message and will get back to you as soon as possible.</p>
              
              <div class="message-box">
                <h3 style="color: #1e40af; margin-top: 0;">Your Message Summary:</h3>
                <p><strong>Subject:</strong> ${subject || 'No subject provided'}</p>
                <p><strong>Message:</strong><br>${message.replace(/\n/g, '<br>')}</p>
              </div>

              <p>Our team typically responds within 24-48 hours during business days. If your inquiry is urgent, please feel free to call us directly.</p>

              <div class="contact-info">
                <h3 style="color: #1e40af; margin-top: 0;">Our Contact Information:</h3>
                <p><strong>Address:</strong> 43 Station Dr, 1st floor, Morningside, Durban, 4001</p>
                <p><strong>Phone:</strong> 031 303 7711</p>
                <p><strong>Fax:</strong> 031 303 6350</p>
                <p><strong>Email:</strong> admin@ftr.co.za</p>
                <p><strong>Hours:</strong> Monday - Friday, 8:00 AM - 5:00 PM SAST</p>
              </div>

              <p style="margin-top: 30px;">Best regards,<br><strong>The FTR Solutions Team</strong><br><em>Your IT Business Partner</em></p>

              <div class="footer">
                <p>This is an automated confirmation email. Please do not reply to this message.</p>
                <p>&copy; ${new Date().getFullYear()} FTR Solutions. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Send both emails
    await transporter.sendMail(recipientMailOptions);
    await transporter.sendMail(senderMailOptions);

    res.status(200).json({ 
      success: true, 
      message: 'Emails sent successfully' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ 
      error: 'Failed to send email',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Email API server running on port ${PORT}`);
  console.log(` Ready to send emails via ${process.env.SMTP_HOST}`);
});