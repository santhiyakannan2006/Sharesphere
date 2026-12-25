import os
import aiosmtplib
from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv()


async def send_otp_email(to_email: str, otp: str):

    message = EmailMessage()
    message["From"] = os.getenv("SMTP_EMAIL")
    message["To"] = to_email
    message["Subject"] = "ShareSphere - Email Verification OTP"

    message.set_content(
        f"Your ShareSphere verification OTP is: {otp}\n\n"
        "This OTP is valid for 5 minutes.\n"
        "Please do not share it with anyone."
    )

    try:
        await aiosmtplib.send(
            message,
            hostname=os.getenv("SMTP_SERVER", "smtp.gmail.com"),
            port=int(os.getenv("SMTP_PORT", "587")),
            start_tls=True,
            username=os.getenv("SMTP_EMAIL"),
            password=os.getenv("SMTP_PASSWORD")
        )
        print("OTP email sent successfully")

    except Exception as e:
        print("EMAIL ERROR:", repr(e))
        raise