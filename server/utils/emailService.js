const nodemailer = require('nodemailer');

/**
 * Sends an email notification to the business owner whenever a new inquiry arrives.
 * Non-blocking, fails gracefully with a warning if SMTP credentials are missing or invalid.
 */
async function sendInquiryEmail(inquiry) {
  try {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL, FRONTEND_URL } = process.env;

    // If SMTP host or user is missing, skip cleanly
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      console.warn('⚠️ [EmailService] SMTP credentials not fully configured in .env. Skipping inquiry email notification.');
      return;
    }

    const recipient = NOTIFY_EMAIL || 'admin@yougotravel.com';
    const adminLink = `${FRONTEND_URL || 'http://localhost:3000'}/admin/inquiries`;

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const destinationOrPkg = inquiry.packageTitle || inquiry.destination || 'Custom Holiday';
    const guests = `${inquiry.adults || 2} Adults${inquiry.kids && inquiry.kids !== '0' ? `, ${inquiry.kids} Kids` : ''}`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #0b1a28; color: #ffffff; padding: 24px; text-align: center;">
          <h2 style="margin: 0; color: #f59e0b; font-size: 22px;">🎉 New Travel Inquiry Received!</h2>
          <p style="margin: 6px 0 0; color: #94a3b8; font-size: 14px;">YTC - YouGo Travel Company</p>
        </div>
        
        <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
          <p style="margin-top: 0; font-size: 15px;">A new traveler inquiry has just arrived via <strong>${inquiry.source}</strong>:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold; width: 140px;">Customer Name:</td>
              <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${inquiry.name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Phone Number:</td>
              <td style="padding: 8px 0; color: #0f172a; font-weight: 600;"><a href="tel:${inquiry.phone}" style="color: #0284c7; text-decoration: none;">${inquiry.phone}</a></td>
            </tr>
            ${inquiry.email ? `
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Email Address:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${inquiry.email}" style="color: #0284c7; text-decoration: none;">${inquiry.email}</a></td>
            </tr>` : ''}
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Destination / Tour:</td>
              <td style="padding: 8px 0; color: #d97706; font-weight: bold;">${destinationOrPkg}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Travel Date:</td>
              <td style="padding: 8px 0; color: #0f172a;">${inquiry.travelDate || 'Flexible'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Guests:</td>
              <td style="padding: 8px 0; color: #0f172a;">${guests}</td>
            </tr>
            ${inquiry.budget ? `
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Budget:</td>
              <td style="padding: 8px 0; color: #0f172a;">${inquiry.budget}</td>
            </tr>` : ''}
            ${inquiry.message ? `
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Message / Notes:</td>
              <td style="padding: 8px 0; color: #0f172a;">${inquiry.message}</td>
            </tr>` : ''}
          </table>

          <div style="text-align: center; margin-top: 24px;">
            <a href="${adminLink}" style="display: inline-block; background-color: #f59e0b; color: #0b1a28; text-decoration: none; font-weight: bold; padding: 12px 28px; border-radius: 8px; font-size: 14px;">Open Admin Dashboard</a>
          </div>
        </div>

        <div style="background-color: #f8fafc; padding: 16px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #f1f5f9;">
          YTC - YouGo Travel Company CRM • Automated Lead Notification
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"YTC Travel Inquiries" <${SMTP_USER}>`,
      to: recipient,
      subject: `🚨 New Lead: ${inquiry.name} - ${destinationOrPkg}`,
      html: htmlContent,
    });

    console.log(`✉️ [EmailService] Notification email sent successfully to ${recipient}`);
  } catch (error) {
    console.warn('⚠️ [EmailService] Failed to send inquiry email notification:', error.message);
  }
}

module.exports = { sendInquiryEmail };

