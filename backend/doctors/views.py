from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from accounts.permissions import IsAdmin
from .models import DoctorProfile
from .serializers import DoctorSerializer
from django.contrib.auth import get_user_model
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import random
import string


class DoctorListView(generics.ListAPIView):
    queryset = DoctorProfile.objects.filter(is_active=True)
    serializer_class = DoctorSerializer
    permission_classes = [IsAuthenticated]

class DoctorCreateView(generics.CreateAPIView):
    queryset = DoctorProfile.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [IsAuthenticated, IsAdmin]

User = get_user_model()


class EnableDoctorAccessView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):

        try:
            doctor = DoctorProfile.objects.get(pk=pk)
        except DoctorProfile.DoesNotExist:
            return Response(
                {"error": "Doctor not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if doctor.user:
            return Response(
                {"error": "Doctor already has portal access"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Generate temporary password
        temp_password = ''.join(
            random.choices(string.ascii_letters + string.digits, k=8)
        )

        # Create user account
        user = User.objects.create_user(
            username=f"doctor_{doctor.id}",
            email=f"doctor{doctor.id}@hospital.com",
            password=temp_password,
            role="DOCTOR"
        )

        # Link doctor to user
        doctor.user = user
        doctor.save()

        return Response(
            {
                "message": "Doctor portal access enabled",
                "username": user.username,
                "temporary_password": temp_password
            },
            status=status.HTTP_201_CREATED
        )
    
class DisableDoctorAccessView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):

        try:
            doctor = DoctorProfile.objects.get(pk=pk)
        except DoctorProfile.DoesNotExist:
            return Response({"error": "Doctor not found"}, status=404)

        if not doctor.user:
            return Response({"error": "Doctor has no portal access"}, status=400)

        doctor.user.is_active = False
        doctor.user.save()

        return Response({"message": "Doctor portal access disabled"})
    
class ResetDoctorPasswordView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):

        try:
            doctor = DoctorProfile.objects.get(pk=pk)
        except DoctorProfile.DoesNotExist:
            return Response({"error": "Doctor not found"}, status=404)

        if not doctor.user:
            return Response({"error": "Doctor has no portal access"}, status=400)

        new_password = ''.join(
            random.choices(string.ascii_letters + string.digits, k=8)
        )

        doctor.user.set_password(new_password)
        doctor.user.save()

        return Response({
            "message": "Password reset successful",
            "temporary_password": new_password
        })

class UpdateDoctorEmailView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):

        new_email = request.data.get("email")

        if not new_email:
            return Response({"error": "Email required"}, status=400)

        try:
            doctor = DoctorProfile.objects.get(pk=pk)
        except DoctorProfile.DoesNotExist:
            return Response({"error": "Doctor not found"}, status=404)

        if not doctor.user:
            return Response({"error": "Doctor has no portal access"}, status=400)

        doctor.user.email = new_email
        doctor.user.save()

        return Response({"message": "Doctor email updated"})