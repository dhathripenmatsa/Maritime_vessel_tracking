from django.db import models
from django.contrib.auth.models import User


class Profile(models.Model):
    ROLE_CHOICES = (
        ('operator', 'Operator'),
        ('analyst', 'Analyst'),
        ('admin', 'Admin'),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='operator')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"


class Port(models.Model):
    name = models.CharField(max_length=200)
    country = models.CharField(max_length=100)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)

    def __str__(self):
        return self.name


class Vessel(models.Model):
    name = models.CharField(max_length=200)
    imo_number = models.CharField(max_length=20, unique=True)
    vessel_type = models.CharField(max_length=100)
    flag = models.CharField(max_length=100)
    length = models.FloatField(null=True, blank=True)
    width = models.FloatField(null=True, blank=True)

    def __str__(self):
        return self.name


class Voyage(models.Model):
    vessel = models.ForeignKey(Vessel, on_delete=models.CASCADE)
    origin_port = models.ForeignKey(Port, on_delete=models.SET_NULL, null=True, related_name='voyages_origin')
    destination_port = models.ForeignKey(Port, on_delete=models.SET_NULL, null=True, related_name='voyages_destination')
    start_time = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=50, default='planned')
    cargo_type = models.CharField(max_length=100, null=True, blank=True)

    def __str__(self):
        return f"{self.vessel} {self.origin_port} -> {self.destination_port}"


class Event(models.Model):
    event_type = models.CharField(max_length=50)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    severity = models.CharField(max_length=50, blank=True)
    occurred_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.title


class Notification(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    message = models.TextField(blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}: {self.title}"
