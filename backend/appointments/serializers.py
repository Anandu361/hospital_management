from rest_framework import serializers
from django.utils import timezone
from .models import Appointment
from doctors.models import DoctorProfile


class AppointmentCreateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Appointment
        fields = ["doctor", "appointment_date", "appointment_time"]

    def validate(self, data):
        doctor = data["doctor"]
        appointment_date = data["appointment_date"]
        appointment_time = data["appointment_time"]

        # ❌ Prevent booking inactive doctor
        if not doctor.is_active:
            raise serializers.ValidationError("Doctor is not active.")

        # ❌ Prevent booking in the past
        today = timezone.now().date()
        if appointment_date < today:
            raise serializers.ValidationError("Cannot book appointment in the past.")

        # ❌ Prevent double booking (extra check)
        if Appointment.objects.filter(
            doctor=doctor,
            appointment_date=appointment_date,
            appointment_time=appointment_time
        ).exists():
            raise serializers.ValidationError("This time slot is already booked.")

        return data

    def create(self, validated_data):
        user = self.context["request"].user

        return Appointment.objects.create(
            patient=user,
            **validated_data
        )
    
class AppointmentListSerializer(serializers.ModelSerializer):

    doctor_name = serializers.CharField(source="doctor.full_name", read_only=True)
    specialization = serializers.CharField(source="doctor.specialization", read_only=True)

    class Meta:
        model = Appointment
        fields = [
            "id",
            "doctor",
            "doctor_name",
            "specialization",
            "appointment_date",
            "appointment_time",
            "status",
        ]