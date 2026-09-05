package com.example.auth_api.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String fromAddress;

    @Value("${app.frontend-url:http://localhost:5173}")
    private String frontendUrl;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String toEmail, String name, String token) {
        String link = frontendUrl + "/verify-email?token=" + token;
        String subject = "Verify your FinTrack Account";
        String html = buildVerificationHtml(name, link);
        sendHtml(toEmail, subject, html);
    }

    public void sendPasswordResetEmail(String toEmail, String name, String token) {
        String link = frontendUrl + "/reset-password?token=" + token;
        String subject = "Reset your FinTrack Password";
        String html = buildResetHtml(name, link);
        sendHtml(toEmail, subject, html);
    }

    private void sendHtml(String toEmail, String subject, String htmlContent) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromAddress.isBlank() ? "noreply@fintrack.app" : fromAddress);
            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);

            mailSender.send(message);
            log.info("Email sent to {} with subject '{}'", toEmail, subject);
        } catch (MessagingException e) {
            log.error("Failed to send email to {}: {}", toEmail, e.getMessage());
            throw new RuntimeException("Failed to send email. Please try again later.", e);
        }
    }

    private String buildVerificationHtml(String name, String link) {
        return """
                <!DOCTYPE html>
                <html lang="en">
                <head>
                  <meta charset="UTF-8" />
                  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                  <title>Verify your FinTrack Account</title>
                </head>
                <body style="margin:0; padding:0; background-color:#f4f5f7; font-family: Arial, Helvetica, sans-serif;">
                  <table role="presentation" width="100%%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7; padding:32px 16px;">
                    <tr>
                      <td align="center">
                        <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px; width:100%%; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 16px rgba(0,0,0,0.08);">
                          <tr>
                            <td style="background:linear-gradient(135deg,#6c2bd9,#aa3bff); padding:32px 40px; text-align:center;">
                              <span style="font-size:24px; font-weight:bold; color:#ffffff; letter-spacing:1px;">FINTRACK</span>
                              <p style="margin:6px 0 0; font-size:13px; color:rgba(255,255,255,0.85);">Manage Money Smarter</p>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding:40px 40px 32px;">
                              <h1 style="margin:0 0 16px; font-size:22px; color:#1a1a2e;">Welcome to FinTrack, %s!</h1>
                              <p style="margin:0 0 16px; font-size:15px; line-height:1.6; color:#555555;">
                                Thanks for creating your account. Please verify your email address to activate your FinTrack account.
                              </p>
                              <table role="presentation" width="100%%" cellpadding="0" cellspacing="0" style="margin:28px 0;">
                                <tr>
                                  <td align="center">
                                    <a href="%s" style="display:inline-block; background-color:#aa3bff; color:#ffffff; padding:14px 32px; border-radius:8px; font-size:15px; font-weight:bold; text-decoration:none;">Verify My Email</a>
                                  </td>
                                </tr>
                              </table>
                              <p style="margin:0 0 16px; font-size:13px; line-height:1.6; color:#888888;">
                                This verification link will expire in <strong>30 minutes</strong>.
                              </p>
                              <p style="margin:0; font-size:13px; line-height:1.6; color:#888888;">
                                If you did not create this account, you can safely ignore this email.
                              </p>
                            </td>
                          </tr>
                          <tr>
                            <td style="background-color:#fafafc; padding:20px 40px; text-align:center; border-top:1px solid #eeeeee;">
                              <p style="margin:0; font-size:12px; color:#aaaaaa;">&copy; 2026 FinTrack. All rights reserved.</p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </body>
                </html>
                """.formatted(name, link);
    }

    private String buildResetHtml(String name, String link) {
        return """
                <!DOCTYPE html>
                <html lang="en">
                <head>
                  <meta charset="UTF-8" />
                  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                  <title>Reset your FinTrack Password</title>
                </head>
                <body style="margin:0; padding:0; background-color:#f4f5f7; font-family: Arial, Helvetica, sans-serif;">
                  <table role="presentation" width="100%%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7; padding:32px 16px;">
                    <tr>
                      <td align="center">
                        <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px; width:100%%; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 16px rgba(0,0,0,0.08);">
                          <tr>
                            <td style="background:linear-gradient(135deg,#6c2bd9,#aa3bff); padding:32px 40px; text-align:center;">
                              <span style="font-size:24px; font-weight:bold; color:#ffffff; letter-spacing:1px;">FINTRACK</span>
                              <p style="margin:6px 0 0; font-size:13px; color:rgba(255,255,255,0.85);">Manage Money Smarter</p>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding:40px 40px 32px;">
                              <h1 style="margin:0 0 16px; font-size:22px; color:#1a1a2e;">Reset your password, %s</h1>
                              <p style="margin:0 0 16px; font-size:15px; line-height:1.6; color:#555555;">
                                We received a request to reset your FinTrack password. Click the button below to choose a new password.
                              </p>
                              <table role="presentation" width="100%%" cellpadding="0" cellspacing="0" style="margin:28px 0;">
                                <tr>
                                  <td align="center">
                                    <a href="%s" style="display:inline-block; background-color:#aa3bff; color:#ffffff; padding:14px 32px; border-radius:8px; font-size:15px; font-weight:bold; text-decoration:none;">Reset My Password</a>
                                  </td>
                                </tr>
                              </table>
                              <p style="margin:0 0 16px; font-size:13px; line-height:1.6; color:#888888;">
                                This reset link will expire in <strong>30 minutes</strong>.
                              </p>
                              <p style="margin:0; font-size:13px; line-height:1.6; color:#888888;">
                                If you did not request this, you can safely ignore this email. Your password will not be changed.
                              </p>
                            </td>
                          </tr>
                          <tr>
                            <td style="background-color:#fafafc; padding:20px 40px; text-align:center; border-top:1px solid #eeeeee;">
                              <p style="margin:0; font-size:12px; color:#aaaaaa;">&copy; 2026 FinTrack. All rights reserved.</p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </body>
                </html>
                """.formatted(name, link);
    }
}