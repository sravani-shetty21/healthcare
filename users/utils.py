from django.core.mail import EmailMessage
from django.conf import settings


def send_welcome_email(user_email, first_name):
    subject = "Welcome to HealthCare Portal"

    message = f"""
        Hello {first_name},

        Welcome to HealthCare Portal!

        Your account has been created successfully, and you can now access all features of the platform.

        With your account, you can:
        • Manage your medical records
        • Add and view family member details
        • Upload and store important documents securely

        If you have any questions or need assistance, feel free to contact our support team.

        We're glad to have you with us!

        Regards,  
        HealthCare Team
        """

    email = EmailMessage(subject,message.strip(),settings.DEFAULT_FROM_EMAIL,[user_email])

    email.send(fail_silently=False)


def send_login_email(user_email):

    subject = "Security Alert: New Login to Your Account"

    message = f"""
        Hello,

        We noticed a successful login to your account.

        If this was you, no further action is required.

        If you did NOT perform this login, please secure your account immediately by resetting your password.

        For your security, we recommend:
        • Changing your password
        • Reviewing your account activity

        If you need assistance, please contact our support team.

        Regards,  
        HealthCare Team
        """

    email = EmailMessage(subject,message.strip(),settings.DEFAULT_FROM_EMAIL,[user_email])

    email.send(fail_silently=True)


def send_reset_email(user_email, user_id):
    subject = "Reset Your Password"

    message = f"""
        Hello,

        You requested to reset your password.

        Please use the following details to reset your password:

        User ID: {user_id}

        Go to the reset password page in the application and enter your new password.

        If you did not request this, please ignore this email.

        Regards,  
        HealthCare Team
        """

    email = EmailMessage(subject,message.strip(),settings.DEFAULT_FROM_EMAIL,[user_email])

    email.send(fail_silently=False)

def send_password_changed_email(user_email):
    subject = "Password Changed Successfully"

    message = """
    Your password has been changed successfully.

    If you did not perform this action, please reset your password immediately.

    Regards,

    HealthCare Team
    """

    email = EmailMessage(subject,message,settings.DEFAULT_FROM_EMAIL,[user_email])

    email.send(fail_silently=False)