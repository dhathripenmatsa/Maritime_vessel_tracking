from django.db import models
from vessels.models import Vessel
from ports.models import Port

class Notification(models.Model):
    ALERT_TYPES = (
        ('CONGESTION', 'Congestion'),
        ('WEATHER', 'Weather'),
        ('SAFETY', 'Safety'),
    )

    vessel = models.ForeignKey(Vessel, on_delete=models.CASCADE, null=True, blank=True)
    port = models.ForeignKey(Port, on_delete=models.CASCADE, null=True, blank=True)

    alert_type = models.CharField(max_length=20, choices=ALERT_TYPES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.alert_type} Alert"
