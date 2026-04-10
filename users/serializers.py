import re

from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import authenticate

from rest_framework import serializers

from .models import UserProfile,FamilyMember,FamilyMemberFile,Doctor,Appointment, Service, ServiceBooking

# LOGIN SERIALIZER

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        email = data.get("email")
        password = data.get("password")

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError("Invalid credentials")

        if not user.check_password(password):
            raise serializers.ValidationError("Invalid credentials")

        return user

# REGISTER SERIALIZER

class RegisterSerializer(serializers.Serializer):
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    phone_number = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    # Global validation
    def validate(self, data):
        if User.objects.filter(email=data["email"]).exists():
            raise serializers.ValidationError({
                "email": "Email already exists"
            })

        return data

    # First name validation
    def validate_first_name(self, value):
        if len(value) < 3:
            raise serializers.ValidationError("Minimum 3 characters required")
        return value

    # Last name validation
    def validate_last_name(self, value):
        if not value.strip():
            raise serializers.ValidationError("Last name is required")
        return value

    # Phone number validation (India format)
    def validate_phone_number(self, value):
        if not re.match(r"^[6-9]\d{9}$", value):
            raise serializers.ValidationError(
                "Enter valid 10-digit phone number"
            )
        
        return value

    # Password validation
    def validate_password(self, value):
        validate_password(value)

        if not re.search(r"[A-Z]", value):
            raise serializers.ValidationError(
                "Must contain at least one uppercase letter"
            )

        if not re.search(r"[0-9]", value):
            raise serializers.ValidationError(
                "Must contain at least one number"
            )
        if not re.search(r'[!@#$%^&*]', value):
            raise serializers.ValidationError(
                "Password must contain special character"
            )

        return value
    

    # Create user + profile
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["email"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=validated_data["first_name"],
            last_name=validated_data["last_name"]
        )

        UserProfile.objects.create(
            user=user,
            phone_number=validated_data["phone_number"]
        )

        return user
    


class FamilyMemberFileSerializer(serializers.ModelSerializer):

    class Meta:
        model = FamilyMemberFile
        fields = [
            "id",
            "file",
            "description",
            "uploaded_at"
        ]

# FAMILY MEMBER SERIALIZER

class FamilyMemberSerializer(serializers.ModelSerializer):
    files = FamilyMemberFileSerializer(many=True, read_only=True)

    class Meta:
        model = FamilyMember
        fields = ["id","user","name","age","gender","relation","blood_group","nationality","profile_photo","files"]
        read_only_fields = ["user"]

    # Handle update (including image update)
    def update(self, instance, validated_data):

        instance.name = validated_data.get("name", instance.name)
        instance.age = validated_data.get("age", instance.age)
        instance.gender = validated_data.get("gender", instance.gender)
        instance.relation = validated_data.get("relation", instance.relation)
        instance.blood_group = validated_data.get("blood_group", instance.blood_group)
        instance.nationality = validated_data.get("nationality", instance.nationality)

        # Update profile photo only if provided
        if "profile_photo" in validated_data:
            instance.profile_photo = validated_data.get("profile_photo")

        instance.save()
        return instance

# DOCTOR SERIALIZER

class DoctorSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    name = serializers.SerializerMethodField()
    available_dates = serializers.SerializerMethodField()
    available_times = serializers.SerializerMethodField()

    class Meta:
        model = Doctor
        fields = "__all__"

    def get_image(self, obj):
        request = self.context.get("request")

        if obj.image:
            return request.build_absolute_uri(obj.image.url)

        return None

    def get_name(self, obj):
        return obj.user.get_full_name()

    def get_available_dates(self, obj):
        from datetime import date, timedelta

        today = date.today()

        return [
            (today + timedelta(days=i)).isoformat()
            for i in range(5)
        ]

    def get_available_times(self, obj):
        return [
            "11:00 AM",
            "03:00 PM",
            "05:00 PM"
        ]

# APPOINTMENT SERIALIZER

class AppointmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Appointment
        fields = "__all__"
        

class ServiceSerializer(serializers.ModelSerializer):

    class Meta:
        model = Service
        fields = "__all__"


class ServiceBookingSerializer(serializers.ModelSerializer):

    service_name = serializers.ReadOnlyField(source="service.name")

    class Meta:
        model = ServiceBooking
        fields = "__all__"
        read_only_fields = ["user"]



