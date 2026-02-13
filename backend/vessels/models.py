from django.db import models
from django.contrib.auth.models import User


class Vessel(models.Model):
    """Model to store vessel information"""
    VESSEL_TYPES = [
        ('CONTAINER', 'Container Ship'),
        ('BULK', 'Bulk Carrier'),
        ('TANKER', 'Tanker'),
        ('GENERAL', 'General Cargo'),
        ('PASSENGER', 'Passenger Ship'),
        ('OTHER', 'Other'),
    ]
    
    imo_number = models.CharField(max_length=20, unique=True, primary_key=True)
    vessel_name = models.CharField(max_length=255)
    vessel_type = models.CharField(max_length=50, choices=VESSEL_TYPES)
    flag_country = models.CharField(max_length=100)
    gross_tonnage = models.FloatField(null=True, blank=True)
    length = models.FloatField(null=True, blank=True)
    width = models.FloatField(null=True, blank=True)
    
    # Real-time position data
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    speed = models.FloatField(null=True, blank=True)
    course = models.FloatField(null=True, blank=True)
    destination = models.CharField(max_length=255, null=True, blank=True)
    last_updated = models.DateTimeField(auto_now=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-updated_at']
    
    def __str__(self):
        return self.vessel_name


class VesselSubscription(models.Model):
    """Model to store user subscriptions to vessels"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='vessel_subscriptions')
    vessel = models.ForeignKey(Vessel, on_delete=models.CASCADE, related_name='subscribers')
    subscribed_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('user', 'vessel')
    
    def __str__(self):
        return f"{self.user.username} - {self.vessel.vessel_name}"
