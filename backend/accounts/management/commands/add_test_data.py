from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta

from accounts.models import Profile

try:
    from accounts.models import Vessel, Port, Voyage, Event, Notification
except Exception:
    Vessel = Port = Voyage = Event = Notification = None


class Command(BaseCommand):
    help = 'Add test data for vessels, ports, voyages, etc.'

    def handle(self, *args, **options):
        self.stdout.write('Adding test data...')

        # create test users with different roles
        if not User.objects.filter(username='operator1').exists():
            user1 = User.objects.create_user('operator1', 'operator1@maritime.com', 'test123')
            Profile.objects.create(user=user1, role='operator')
            self.stdout.write(self.style.SUCCESS('Created operator user'))

        if not User.objects.filter(username='analyst1').exists():
            user2 = User.objects.create_user('analyst1', 'analyst1@maritime.com', 'test123')
            Profile.objects.create(user=user2, role='analyst')
            self.stdout.write(self.style.SUCCESS('Created analyst user'))

        if not User.objects.filter(username='admin1').exists():
            user3 = User.objects.create_user('admin1', 'admin1@maritime.com', 'test123')
            Profile.objects.create(user=user3, role='admin')
            self.stdout.write(self.style.SUCCESS('Created admin user'))

        # create ports if model exists
        if Port is not None:
            ports_data = [
                {'name': 'Port of Singapore', 'country': 'Singapore', 'latitude': 1.2897, 'longitude': 103.8501},
                {'name': 'Port of Shanghai', 'country': 'China', 'latitude': 31.2304, 'longitude': 121.4737},
                {'name': 'Port of Rotterdam', 'country': 'Netherlands', 'latitude': 51.9225, 'longitude': 4.4792},
                {'name': 'Port of Los Angeles', 'country': 'USA', 'latitude': 33.7490, 'longitude': -118.2648},
                {'name': 'Port of Mumbai', 'country': 'India', 'latitude': 19.0760, 'longitude': 72.8777},
            ]

            for port_data in ports_data:
                port, created = Port.objects.get_or_create(
                    name=port_data['name'],
                    defaults=port_data
                )
                if created:
                    self.stdout.write(self.style.SUCCESS(f'Created port: {port.name}'))

        # create vessels if model exists
        if Vessel is not None:
            vessels_data = [
                {'name': 'MV Maritime Express', 'imo_number': 'IMO1234567', 'vessel_type': 'Container Ship', 'flag': 'Singapore', 'length': 300.5, 'width': 40.2},
                {'name': 'MV Ocean Star', 'imo_number': 'IMO2345678', 'vessel_type': 'Bulk Carrier', 'flag': 'Panama', 'length': 250.0, 'width': 35.0},
                {'name': 'MV Sea Voyager', 'imo_number': 'IMO3456789', 'vessel_type': 'Tanker', 'flag': 'Liberia', 'length': 280.3, 'width': 38.5},
                {'name': 'MV Cargo Master', 'imo_number': 'IMO4567890', 'vessel_type': 'Container Ship', 'flag': 'Marshall Islands', 'length': 320.0, 'width': 42.0},
            ]

            for vessel_data in vessels_data:
                vessel, created = Vessel.objects.get_or_create(
                    imo_number=vessel_data['imo_number'],
                    defaults=vessel_data
                )
                if created:
                    self.stdout.write(self.style.SUCCESS(f'Created vessel: {vessel.name}'))

        # create voyages if models exist
        if Voyage is not None and Vessel is not None and Port is not None:
            if Vessel.objects.exists() and Port.objects.exists():
                vessel1 = Vessel.objects.first()
                port1 = Port.objects.first()
                port2 = Port.objects.all()[1] if Port.objects.count() > 1 else port1

                voyage, created = Voyage.objects.get_or_create(
                    vessel=vessel1,
                    origin_port=port1,
                    destination_port=port2,
                    defaults={
                        'start_time': timezone.now(),
                        'status': 'in_progress',
                        'cargo_type': 'Containers'
                    }
                )
                if created:
                    self.stdout.write(self.style.SUCCESS(f'Created voyage: {vessel1.name}'))

        # create events if model exists
        if Event is not None:
            events_data = [
                {'event_type': 'storm', 'title': 'Heavy Storm Warning', 'description': 'Severe weather conditions expected', 'latitude': 10.0, 'longitude': 100.0, 'severity': 'high', 'occurred_at': timezone.now() - timedelta(days=1)},
                {'event_type': 'piracy', 'title': 'Piracy Alert', 'description': 'Piracy incident reported in area', 'latitude': 5.0, 'longitude': 95.0, 'severity': 'high', 'occurred_at': timezone.now() - timedelta(hours=12)},
                {'event_type': 'weather', 'title': 'High Wind Warning', 'description': 'Strong winds expected', 'latitude': 15.0, 'longitude': 105.0, 'severity': 'medium', 'occurred_at': timezone.now() - timedelta(hours=6)},
            ]

            for event_data in events_data:
                event, created = Event.objects.get_or_create(
                    title=event_data['title'],
                    defaults=event_data
                )
                if created:
                    self.stdout.write(self.style.SUCCESS(f'Created event: {event.title}'))

        # create notifications if model exists
        if Notification is not None and User.objects.exists():
            user = User.objects.first()
            Notification.objects.get_or_create(
                user=user,
                title='Welcome to Maritime Platform',
                defaults={
                    'message': 'Welcome! Your account has been created successfully.',
                    'is_read': False
                }
            )

        self.stdout.write(self.style.SUCCESS('Test data added successfully!'))
