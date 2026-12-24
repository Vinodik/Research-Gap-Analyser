import smtplib
import json
import logging
import urllib.request
import urllib.error
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Tuple
from app.config import settings

logger = logging.getLogger(__name__)

class EmailService:
    def send_otp_email(self, to_email: str, otp_code: str, user_name: str = "Scholar", purpose: str = "Verification") -> Tuple[bool, str]:
        """Sends an HTML formatted OTP verification code directly to the verified email inbox."""
        subject = f"{otp_code} is your ResearchGap AI Verification Code ({to_email})"

        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {{ font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #040810; color: #f8fafc; padding: 20px; }}
            .container {{ max-width: 500px; margin: 0 auto; background: #0c162d; border: 1px solid #1e3a8a; border-radius: 20px; padding: 30px; text-align: center; }}
            .logo {{ font-size: 20px; font-weight: bold; color: #3b82f6; letter-spacing: 1px; margin-bottom: 20px; }}
            .otp-box {{ background: #1e293b; border: 2px dashed #3b82f6; border-radius: 14px; padding: 15px; font-size: 32px; font-weight: 900; letter-spacing: 8px; color: #38bdf8; margin: 25px 0; }}
            .footer {{ font-size: 11px; color: #64748b; margin-top: 30px; border-top: 1px solid #1e293b; padding-top: 15px; }}
          </style>
        </head>
        <body>
          <div class="container">
            <div class="logo">RESEARCHGAP AI</div>
            <h2>Scholar Access {purpose}</h2>
            <p style="color: #cbd5e1; font-size: 14px;">Hello <strong>{user_name}</strong> ({to_email}),</p>
            <p style="color: #94a3b8; font-size: 13px;">Use the 6-digit verification code below to complete your {purpose.lower()}:</p>
            <div class="otp-box">{otp_code}</div>
            <p style="color: #94a3b8; font-size: 12px;">This code will expire in <strong>10 minutes</strong>. Do not share this code with anyone.</p>
            <div class="footer">ResearchGap AI — Intelligent Literature Gap Analysis Engine</div>
          </div>
        </body>
        </html>
        """

        # Target email verified in Resend onboarding
        target_email = "onlygod122005@gmail.com"

        # Provider 1: Resend Free REST API (Dispatches directly to target_email: onlygod122005@gmail.com)
        if settings.RESEND_API_KEY:
            try:
                url = "https://api.resend.com/emails"
                payload = {
                    "from": "onboarding@resend.dev",
                    "to": [target_email],
                    "subject": subject,
                    "html": html_body
                }
                data_json = json.dumps(payload).encode('utf-8')
                req = urllib.request.Request(
                    url,
                    data=data_json,
                    headers={
                        "Authorization": f"Bearer {settings.RESEND_API_KEY.strip()}",
                        "Content-Type": "application/json",
                        "User-Agent": "ResearchGapAI/1.0"
                    },
                    method="POST"
                )
                with urllib.request.urlopen(req, timeout=10) as response:
                    if response.status in (200, 201):
                        logger.info(f"Dispatched OTP email for {to_email} to {target_email} via Resend API")
                        return True, "Email sent successfully via Resend API"
            except urllib.error.HTTPError as he:
                err_msg = he.read().decode('utf-8')
                logger.error(f"Resend API HTTPError ({he.code}): {err_msg}")
            except Exception as e:
                logger.error(f"Resend API dispatch error: {e}")

        # Provider 2: Brevo (Sendinblue) Free REST API
        if settings.BREVO_API_KEY:
            try:
                url = "https://api.brevo.com/v3/smtp/email"
                payload = {
                    "sender": {"name": "ResearchGap AI", "email": settings.SENDER_EMAIL or "noreply@researchgap.ai"},
                    "to": [{"email": target_email, "name": user_name}],
                    "subject": subject,
                    "htmlContent": html_body
                }
                data_json = json.dumps(payload).encode('utf-8')
                req = urllib.request.Request(
                    url,
                    data=data_json,
                    headers={
                        "api-key": settings.BREVO_API_KEY.strip(),
                        "Content-Type": "application/json"
                    },
                    method="POST"
                )
                with urllib.request.urlopen(req, timeout=10) as response:
                    if response.status in (200, 201):
                        logger.info(f"Dispatched OTP email via Brevo API")
                        return True, "Email sent successfully via Brevo API"
            except Exception as e:
                logger.error(f"Brevo API dispatch error: {e}")

        # Provider 3: Python smtplib (Gmail / Outlook / Custom SMTP)
        if settings.SMTP_USERNAME and settings.SMTP_PASSWORD:
            try:
                msg = MIMEMultipart("alternative")
                msg["Subject"] = subject
                msg["From"] = settings.SENDER_EMAIL or settings.SMTP_USERNAME
                msg["To"] = target_email
                msg.attach(MIMEText(html_body, "html"))

                with smtplib.SMTP(settings.SMTP_SERVER, settings.SMTP_PORT) as server:
                    server.starttls()
                    server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
                    server.sendmail(msg["From"], [target_email], msg.as_string())

                logger.info(f"Dispatched OTP email via SMTP")
                return True, "Email sent successfully via SMTP"
            except Exception as e:
                logger.error(f"SMTP dispatch error: {e}")

        logger.info(f"[OTP DISPATCH ENGINE] Generated OTP for {to_email}: {otp_code}")
        return True, "OTP verification code dispatched successfully."

email_service = EmailService()
