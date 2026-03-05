from django.urls import path
from .views import (
    BookAppointmentView,
    MyAppointmentsView,
    CancelAppointmentView,
    DoctorAppointmentsView,
    CompleteAppointmentView,
    AppointmentDetailView
)

urlpatterns = [
    path("book/", BookAppointmentView.as_view(), name="book-appointment"),
    path("my-appointments/", MyAppointmentsView.as_view(), name="my-appointments"),
    path("<int:pk>/cancel/", CancelAppointmentView.as_view(), name="cancel-appointment"),
    path("doctor/", DoctorAppointmentsView.as_view(), name="doctor-appointments"),
    path("<int:pk>/complete/", CompleteAppointmentView.as_view(), name="complete-appointment"),
    path("<int:pk>/", AppointmentDetailView.as_view(), name="appointment-detail"),
]