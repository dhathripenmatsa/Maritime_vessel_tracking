from django.db import models

class Port(models.Model):
    name = models.CharField(max_length=255)
    country = models.CharField(max_length=100)
    latitude = models.FloatField()
    longitude = models.FloatField()

    wait_time_hours = models.FloatField(default=0)
    arrivals_today = models.IntegerField(default=0)
    departures_today = models.IntegerField(default=0)

    def __str__(self):
        return self.name
