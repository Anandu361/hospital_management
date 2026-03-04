from django.urls import path
from .views import (
    DisableDoctorAccessView,
    DoctorCreateView,
    EnableDoctorAccessView,
    ResetDoctorPasswordView,
    UpdateDoctorEmailView,
)

urlpatterns = [
    path("create/", DoctorCreateView.as_view(), name="doctor-create"),
    path("<int:pk>/enable-access/", EnableDoctorAccessView.as_view(), name="enable-doctor-access"),
    path("<int:pk>/disable-access/", DisableDoctorAccessView.as_view()),
    path("<int:pk>/reset-password/", ResetDoctorPasswordView.as_view()),
    path("<int:pk>/update-email/", UpdateDoctorEmailView.as_view()),
]