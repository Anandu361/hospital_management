from django.db import models
from django.conf import settings
from doctors.models import DoctorProfile


class Appointment(models.Model):

    STATUS_CHOICES = (
        ("SCHEDULED", "Scheduled"),
        ("CANCELLED", "Cancelled"),
        ("COMPLETED", "Completed"),
    )

    patient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    doctor = models.ForeignKey(
        DoctorProfile,
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    appointment_date = models.DateField()
    appointment_time = models.TimeField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="SCHEDULED"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-appointment_date", "-appointment_time"]
        unique_together = ("doctor", "appointment_date", "appointment_time")

    def __str__(self):
        return f"{self.patient.username} - {self.doctor.full_name} ({self.appointment_date})"