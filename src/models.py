from django.db import models

class Port(models.Model):
    # Core identifying information [cite: 112, 118]
    name = models.CharField(max_length=255)
    location = models.CharField(max_length=255)  # Can store coordinates or address [cite: 114]
    country = models.CharField(max_length=100) [cite: 118]
    
    # Analytics fields for congestion and wait times [cite: 121, 133, 135, 139]
    congestion_score = models.FloatField(default=0.0) 
    avg_wait_time = models.FloatField(default=0.0) 
    arrivals = models.IntegerField(default=0)
    departures = models.IntegerField(default=0)
    
    # Tracking for data updates [cite: 143]
    last_update = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.country})"