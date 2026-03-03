from django.urls import path
from .views import (
    DoctorCreateView,
    EnableDoctorAccessView,
)

urlpatterns = [
    path("create/", DoctorCreateView.as_view(), name="doctor-create"),
    path("<int:pk>/enable-access/", EnableDoctorAccessView.as_view(), name="enable-doctor-access"),
]