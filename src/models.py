from django.db import models
from django.contrib.auth.models import User

class Vessel(models.Model):
    # Included as a reference for the foreign keys below
    name = models.CharField(max_length=255)
    imo_number = models.CharField(max_length=100, unique=True)
    # ... other fields from schema

class Port(models.Model):
    name = models.CharField(max_length=255) [cite: 112, 113]
    location = models.CharField(max_length=255) [cite: 114, 115]
    country = models.CharField(max_length=100) [cite: 118, 119]
    congestion_score = models.FloatField(default=0.0) [cite: 121, 122]
    avg_wait_time = models.FloatField(default=0.0) [cite: 133, 134]
    arrivals = models.IntegerField(default=0) [cite: 135]
    departures = models.IntegerField(default=0) [cite: 139, 140]
    last_update = models.DateTimeField(auto_now=True) [cite: 143, 144]

    def __str__(self):
        return self.name

class Notification(models.Model):
    # Added categories for congestion, weather, and safety alerts [cite: 36]
    NOTIFICATION_TYPES = (
        ('CONGESTION', 'Port Congestion'),
        ('WEATHER', 'Adverse Weather'),
        ('SAFETY', 'Safety/Piracy Risk'),
        ('SYSTEM', 'System Alert'),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE) [cite: 109, 110]
    vessel = models.ForeignKey(Vessel, on_delete=models.SET_NULL, null=True, blank=True) [cite: 111]
    message = models.TextField() [cite: 126, 128]
    type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES) [cite: 127]
    timestamp = models.DateTimeField(auto_now_add=True) [cite: 141, 142]

    def __str__(self):
        return f"{self.type}: {self.message[:30]}"
