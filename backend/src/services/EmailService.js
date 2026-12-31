import logger from "../utils/logger.js";
import { getResend } from '../config/resend.js';
import nodemailer from 'nodemailer';

export class EmailService {
  constructor() {
    this.appName = process.env.APP_NAME || 'Milaya';
    this.clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  }

  // Helper to get Nodemailer transporter if configured
  getTransporter() {
    const host = process.env.SMTP_HOST || process.env.ZEPTOMAIL_SMTP_HOST;
    const user = process.env.SMTP_USER || process.env.ZEPTOMAIL_SMTP_USER;
    const pass = (process.env.SMTP_PASS || process.env.ZEPTOMAIL_API_KEY || '')
      .replace(/\\n/g, '')
      .replace(/\n/g, '')
      .replace(/"/g, '')
      .trim();
    const port = Number(process.env.SMTP_PORT) || 465;
    const secure = process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

    if (host && user && pass) {
      return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user,
          pass,
        },
        connectionTimeout: 10000, // 10 second timeout so it doesn't hang forever
        greetingTimeout: 10000,
        socketTimeout: 10000,
      });
    }

    if (process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD) {
      return nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true, // using 465 for Gmail as well to avoid cloud provider blocks on 587
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_APP_PASSWORD,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 10000,
      });
    }
    return null;
  }

  // Helper to format Resend from address
  getFromAddress() {
    const emailFrom = process.env.SMTP_FROM_EMAIL || process.env.EMAIL_FROM || 'onboarding@resend.dev';
    const fromName = process.env.SMTP_FROM_NAME || this.appName;
    return `"${fromName}" <${emailFrom}>`;
  }

  getBaseHtml(content) {
    return `<html>
      <body style="font-family: sans-serif; background-color: #f9f9f9; padding: 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px 30px; border-radius: 8px; border: 1px solid #e0e0e0; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
          <div style="text-align: center; margin-bottom: 30px;">
            <a href="https://www.milayafashion.com/" target="_blank" style="text-decoration: none;">
              <img src="https://www.milayafashion.com/updatelogo.jpeg" alt="Milaya" style="height: 60px; max-width: 100%; object-fit: contain; display: block; margin: 0 auto;" />
            </a>
          </div>
          ${content}
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 40px 0 20px 0;" />
          <div style="text-align: center;">
            <a href="https://www.milayafashion.com/" style="color: #111827; text-decoration: none; font-size: 14px; font-weight: bold; letter-spacing: 1px;">WWW.MILAYAFASHION.COM</a>
            <p style="color: #9ca3af; font-size: 12px; margin-top: 10px;">&copy; ${new Date().getFullYear()} Milaya. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>`;
  }

  async sendWelcomeEmail(email, name) {
    const htmlContent = this.getBaseHtml(`
      <h1 style="font-size: 24px; font-weight: bold; color: #111827; text-align: center; margin-bottom: 20px;">Welcome, ${name}!</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6; text-align: center;">Thank you for registering with Milaya. We are thrilled to have you here.</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6; text-align: center;">Explore our exclusive collections and start shopping today.</p>
      <div style="text-align: center; margin-top: 35px;">
        <a href="https://www.milayafashion.com/" style="display: inline-block; background-color: #111827; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase;">Visit Store</a>
      </div>
    `);

    return this.sendEmail({
      to: email,
      subject: `Welcome to ${this.appName}!`,
      html: htmlContent
    });
  }

  async sendVerificationEmail(email, name, otp) {
    const htmlContent = this.getBaseHtml(`
      <h1 style="font-size: 22px; font-weight: bold; color: #111827; text-align: center; margin-bottom: 20px;">Verify Your Account</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hello ${name},</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Please use the following 6-digit One Time Password (OTP) to verify your account. This OTP is valid for 10 minutes.</p>
      <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 20px; border-radius: 8px; font-size: 32px; font-weight: bold; text-align: center; letter-spacing: 8px; color: #0f172a; margin: 30px 0;">
        ${otp}
      </div>
    `);

    return this.sendEmail({
      to: email,
      subject: `Verify your ${this.appName} account`,
      html: htmlContent
    });
  }

  async sendPasswordResetEmail(email, name, otp) {
    const htmlContent = this.getBaseHtml(`
      <h1 style="font-size: 22px; font-weight: bold; color: #111827; text-align: center; margin-bottom: 20px;">Reset Your Password</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hello ${name},</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">You requested to reset your password. Use the following 6-digit OTP to proceed. This OTP is valid for 10 minutes.</p>
      <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 20px; border-radius: 8px; font-size: 32px; font-weight: bold; text-align: center; letter-spacing: 8px; color: #0f172a; margin: 30px 0;">
        ${otp}
      </div>
      <p style="color: #64748b; font-size: 14px; line-height: 1.5; text-align: center;">If you did not request a password reset, please safely ignore this email.</p>
    `);

    return this.sendEmail({
      to: email,
      subject: `Reset your ${this.appName} password`,
      html: htmlContent
    });
  }

  async sendLoginOtpEmail(email, name, otp) {
    const htmlContent = this.getBaseHtml(`
      <h1 style="font-size: 22px; font-weight: bold; color: #111827; text-align: center; margin-bottom: 20px;">Sign in to ${this.appName}</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hello ${name},</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Use this one-time password to sign in. It is valid for 10 minutes.</p>
      <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 20px; border-radius: 8px; font-size: 32px; font-weight: bold; text-align: center; letter-spacing: 8px; color: #0f172a; margin: 30px 0;">
        ${otp}
      </div>
      <p style="color: #64748b; font-size: 14px; line-height: 1.5; text-align: center;">If you did not request this sign-in, safely ignore this email.</p>
    `);

    return this.sendEmail({
      to: email,
      subject: `Your ${this.appName} sign-in code`,
      html: htmlContent
    });
  }

  async sendNewOrderAdminNotificationEmail(adminEmail, orderData, customerName) {
    const htmlContent = this.getBaseHtml(`
      <h1 style="font-size: 22px; font-weight: bold; color: #111827; text-align: center; margin-bottom: 20px;">New Order Received!</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hello Admin,</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Great news! A new order has just been placed by <strong>${customerName}</strong>.</p>
      <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 20px; border-radius: 8px; margin: 25px 0;">
        <p style="margin: 0 0 10px 0; font-size: 16px;"><strong>Order ID:</strong> #${orderData._id}</p>
        <p style="margin: 0 0 10px 0; font-size: 16px;"><strong>Total Amount:</strong> ₹${orderData.totalAmount}</p>
        <p style="margin: 0; font-size: 16px;"><strong>Items:</strong> ${orderData.orderItems.length}</p>
      </div>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Please log in to the admin dashboard to process this order.</p>
      <div style="text-align: center; margin-top: 35px;">
        <a href="https://www.milayafashion.com/admin" style="display: inline-block; background-color: #111827; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase;">View Order Dashboard</a>
      </div>
    `);

    return this.sendEmail({
      to: adminEmail,
      subject: `New Order Received - #${orderData._id} - ${this.appName}`,
      html: htmlContent
    });
  }

  async sendPasswordChangedEmail(email, name) {
    const htmlContent = this.getBaseHtml(`
      <h1 style="font-size: 22px; font-weight: bold; color: #111827; text-align: center; margin-bottom: 20px;">Password Changed Successfully</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hello ${name},</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">This is a confirmation that the password for your account has been successfully changed.</p>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">If you did not make this change, please contact our support team immediately.</p>
      <div style="text-align: center; margin-top: 35px;">
        <a href="https://www.milayafashion.com/login" style="display: inline-block; background-color: #111827; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase;">Go to Login</a>
      </div>
    `);

    return this.sendEmail({
      to: email,
      subject: `Your ${this.appName} password has been updated`,
      html: htmlContent
    });
  }

  async verifyConnection() {
    try {
      const transporter = this.getTransporter();
      if (!transporter) {
        logger.warn("No SMTP transporter configured. Falling back to Resend.");
        return false;
      }
      
      const success = await transporter.verify();
      logger.info("SMTP Connection verified successfully. Ready to send emails.");
      return success;
    } catch (error) {
      logger.error(`SMTP Connection Verification Failed: ${error.message}`);
      console.error(error.stack);
      return false;
    }
  }

  async sendEmail({ to, subject, html }) {
    try {
      let zeptoKey = process.env.ZEPTOMAIL_API_KEY;
      
      if (zeptoKey) {
        zeptoKey = zeptoKey.replace(/\\n/g, '').replace(/\n/g, '').replace(/"/g, '').trim();
        logger.info(`Sending email to ${to} via ZeptoMail REST API (Bypassing SMTP Port Blocking)...`);
        
        // Render Free Tier blocks outbound SMTP (Ports 465, 587, 25). 
        // We use the REST API (HTTPS Port 443) to guarantee delivery.
        const response = await fetch("https://api.zeptomail.in/v1.1/email", {
          method: "POST",
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Zoho-enczapikey " + zeptoKey
          },
          body: JSON.stringify({
            from: {
              address: process.env.SMTP_FROM_EMAIL || process.env.EMAIL_FROM || "noreply@milayafashion.com",
              name: process.env.SMTP_FROM_NAME || this.appName
            },
            to: [{ email_address: { address: to, name: to.split("@")[0] } }],
            subject: subject,
            htmlbody: html
          })
        });

        const data = await response.json();
        
        if (!response.ok) {
           logger.error(`ZeptoMail API Error: ${JSON.stringify(data)}`);
           throw new Error(`ZeptoMail REST API failed: ${data.message || 'Unknown error'}`);
        }
        
        logger.info(`Email sent successfully via ZeptoMail REST API: ${data.request_id}`);
        return data;
      }

      // Fallback to Gmail if ZeptoMail isn't configured
      const transporter = this.getTransporter();
      if (transporter) {
        logger.info(`Sending email to ${to} via Nodemailer...`);
        const info = await transporter.sendMail({
          from: this.getFromAddress(),
          to,
          subject,
          html
        });
        logger.info(`Email sent successfully: ${info.messageId}`);
        return info;
      }

      // Fallback to Resend if nothing else is configured
      logger.info(`Sending email to ${to} via Resend...`);
      const resend = getResend();
      const { data, error } = await resend.emails.send({
        from: this.getFromAddress(),
        to,
        subject,
        html
      });

      if (error) {
        logger.error(`Resend API Error: ${error.message}`);
        throw new Error(error.message || "Resend email delivery failed");
      }
      return data;
    } catch (error) {
      logger.error(`EmailService Error: ${error.message}`);
      throw error;
    }
  }
}

export default new EmailService();
