from django.db import models
from django.conf import settings


class DoctorProfile(models.Model):

    SPECIALIZATION_CHOICES = (
        ("CARDIOLOGY", "Cardiology"),
        ("DERMATOLOGY", "Dermatology"),
        ("NEUROLOGY", "Neurology"),
        ("ORTHOPEDICS", "Orthopedics"),
        ("GENERAL", "General Medicine"),
    )

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="doctor_profile"
    )

    full_name = models.CharField(max_length=150)
    specialization = models.CharField(max_length=50, choices=SPECIALIZATION_CHOICES)
    experience_years = models.PositiveIntegerField()
    consultation_fee = models.DecimalField(max_digits=8, decimal_places=2)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name