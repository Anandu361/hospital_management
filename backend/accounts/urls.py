from django.urls import path
from .views import (
    PatientRegistrationView,
    AdminOnlyTestView,
)


urlpatterns = [
    path("register/", PatientRegistrationView.as_view(), name="patient-register"),
    path("admin-test/", AdminOnlyTestView.as_view(), name="admin-test"),
]