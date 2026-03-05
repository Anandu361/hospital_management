from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from accounts.permissions import IsPatient, IsDoctor
from .models import Appointment
from .serializers import (
    AppointmentCreateSerializer,
    AppointmentListSerializer,
)


class BookAppointmentView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentCreateSerializer
    permission_classes = [IsAuthenticated, IsPatient]

class MyAppointmentsView(generics.ListAPIView):
    serializer_class = AppointmentListSerializer
    permission_classes = [IsAuthenticated, IsPatient]

    def get_queryset(self):
        return Appointment.objects.filter(patient=self.request.user)
    
class CancelAppointmentView(APIView):
    permission_classes = [IsAuthenticated, IsPatient]

    def post(self, request, pk):

        try:
            appointment = Appointment.objects.get(pk=pk, patient=request.user)
        except Appointment.DoesNotExist:
            return Response(
                {"error": "Appointment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if appointment.status != "SCHEDULED":
            return Response(
                {"error": "Only scheduled appointments can be cancelled"},
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.status = "CANCELLED"
        appointment.save()

        return Response({"message": "Appointment cancelled successfully"})
    
class DoctorAppointmentsView(generics.ListAPIView):
    serializer_class = AppointmentListSerializer
    permission_classes = [IsAuthenticated, IsDoctor]

    def get_queryset(self):
        return Appointment.objects.filter(
            doctor__user=self.request.user
        )
    
class CompleteAppointmentView(APIView):
    permission_classes = [IsAuthenticated, IsDoctor]

    def post(self, request, pk):

        try:
            appointment = Appointment.objects.get(
                pk=pk,
                doctor__user=request.user
            )
        except Appointment.DoesNotExist:
            return Response(
                {"error": "Appointment not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if appointment.status != "SCHEDULED":
            return Response(
                {"error": "Only scheduled appointments can be completed"},
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.status = "COMPLETED"
        appointment.save()

        return Response({"message": "Appointment marked as completed"})

class AppointmentDetailView(generics.RetrieveAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentListSerializer
    permission_classes = [IsAuthenticated, IsPatient]

    def get_queryset(self):
        # patient can only view their own appointments
        return Appointment.objects.filter(patient=self.request.user)