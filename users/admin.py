

# Register your models here.
from django.contrib import admin
from .models import Doctor, Service

admin.site.register(Doctor)

admin.site.register(Service)