"""
Script to add sample vessel data for testing
Run with: python manage.py shell < add_sample_data.py
"""

from vessels.models import Vessel

# Clear existing vessels
Vessel.objects.all().delete()

# Sample vessel data
vessels_data = [
    {
        'imo_number': 'IMO9234567',
        'vessel_name': 'Ever Given',
        'vessel_type': 'CONTAINER',
        'flag_country': 'Panama',
        'gross_tonnage': 220000.0,
        'length': 400.0,
        'width': 59.0,
        'latitude': 32.3853,
        'longitude': 32.3435,
        'speed': 15.5,
        'course': 180.0,
        'destination': 'Rotterdam'
    },
    {
        'imo_number': 'IMO9198765',
        'vessel_name': 'MSC Gulsun',
        'vessel_type': 'CONTAINER',
        'flag_country': 'Luxembourg',
        'gross_tonnage': 227000.0,
        'length': 400.0,
        'width': 61.0,
        'latitude': 51.4545,
        'longitude': 0.0,
        'speed': 18.2,
        'course': 90.0,
        'destination': 'Singapore'
    },
    {
        'imo_number': 'IMO7654321',
        'vessel_name': 'Navigator of the Seas',
        'vessel_type': 'PASSENGER',
        'flag_country': 'Bahamas',
        'gross_tonnage': 137000.0,
        'length': 311.0,
        'width': 38.5,
        'latitude': 25.7617,
        'longitude': -80.1918,
        'speed': 20.0,
        'course': 45.0,
        'destination': 'Miami'
    },
    {
        'imo_number': 'IMO5432109',
        'vessel_name': 'Frontline Ltd Supertanker',
        'vessel_type': 'TANKER',
        'flag_country': 'Marshall Islands',
        'gross_tonnage': 159000.0,
        'length': 333.0,
        'width': 60.0,
        'latitude': 29.7589,
        'longitude': 34.5891,
        'speed': 14.5,
        'course': 270.0,
        'destination': 'Suez Canal'
    },
    {
        'imo_number': 'IMO3210987',
        'vessel_name': 'Vale Brasil',
        'vessel_type': 'BULK',
        'flag_country': 'Brazil',
        'gross_tonnage': 180000.0,
        'length': 365.0,
        'width': 65.0,
        'latitude': -23.5505,
        'longitude': -46.6333,
        'speed': 16.0,
        'course': 135.0,
        'destination': 'Shanghai'
    },
]

# Create vessels
for vessel_data in vessels_data:
    vessel, created = Vessel.objects.get_or_create(
        imo_number=vessel_data['imo_number'],
        defaults=vessel_data
    )
    if created:
        print(f"✓ Created: {vessel.vessel_name}")
    else:
        print(f"! Updated: {vessel.vessel_name}")

print(f"\nTotal vessels in database: {Vessel.objects.count()}")
