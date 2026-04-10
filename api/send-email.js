// api/send-email.js
// This is a Node.js API endpoint that handles email sending
// You can deploy this as a serverless function (Vercel, Netlify) or Express.js API

import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message, recipientEmail } = req.body;

  // Validate required fields
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Create a transporter using SMTP
    // NOTE: You'll need to configure this with your actual email service
    // Options include: Gmail, SendGrid, AWS SES, Mailgun, etc.
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // e.g., smtp.gmail.com
      port: process.env.SMTP_PORT || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER, // Your email
        pass: process.env.SMTP_PASS, // Your email password or app password
      },
    });

    // Email content for the recipient (khadikarodia@gmail.com)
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
      text: `
New Contact Form Submission - FTR Solutions

From: ${name}
Email: ${email}
Subject: ${subject || 'No subject provided'}

Message:
${message}

---
This email was sent from the FTR Solutions contact form
Received on ${new Date().toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' })}
      `,
    };

    // Email content for the sender (confirmation)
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
      text: `
Dear ${name},

Thank you for contacting FTR Solutions. We have received your message and will get back to you as soon as possible.

Your Message Summary:
Subject: ${subject || 'No subject provided'}
Message: ${message}

Our team typically responds within 24-48 hours during business days. If your inquiry is urgent, please feel free to call us directly.

Our Contact Information:
Address: 43 Station Dr, 1st floor, Morningside, Durban, 4001
Phone: 031 303 7711
Fax: 031 303 6350
Email: admin@ftr.co.za
Hours: Monday - Friday, 8:00 AM - 5:00 PM SAST

Best regards,
The FTR Solutions Team
Your IT Business Partner

---
This is an automated confirmation email. Please do not reply to this message.
© ${new Date().getFullYear()} FTR Solutions. All rights reserved.
      `,
    };

    // Send both emails
    await transporter.sendMail(recipientMailOptions);
    await transporter.sendMail(senderMailOptions);

    return res.status(200).json({ 
      success: true, 
      message: 'Emails sent successfully' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ 
      error: 'Failed to send email',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}