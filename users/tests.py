# from django.test import TestCase

# # Create your tests here.
# from django.core.mail import send_mail
# from rest_framework.views import APIView
# from rest_framework.response import Response

# class SendEmailView(APIView):

#     def get(self, request):

#         send_mail(
#             subject="Test Email",
#             message="Hello from Django SMTP",
#             from_email="your_email@gmail.com",
#             recipient_list=["receiver@gmail.com"],  # any Gmail
#             fail_silently=False
#         )

#         return Response({"message": "Email sent"})