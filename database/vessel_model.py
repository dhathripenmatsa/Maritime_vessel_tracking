from django.db import models

class Vessel(models.Model):
    name = models.CharField(max_length=255)
    imo_number = models.CharField(max_length=50, unique=True)
    vessel_type = models.CharField(max_length=100)
    company = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    #new fields
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    speed = models.FloatField(null=True, blank=True)
    heading = models.FloatField(null=True, blank=True)
    last_updated = models.DateTimeField(auto_now=True)

    # Export Fields
    is_exported = models.BooleanField(default=False)
    exported_at = models.DateTimeField(null=True, blank=True)
    export_format = models.CharField(
        max_length=20,
        choices=(
            ('CSV', 'CSV'),
            ('EXCEL', 'Excel'),
            ('PDF', 'PDF'),
        ),
        null=True,
        blank=True
    )
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

