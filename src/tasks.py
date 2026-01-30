from celery import shared_task
from .services import MaritimeDataService
from .models import Port, Notification, User

@shared_task
def update_maritime_dashboard():
    ports = Port.objects.all()
    for port in ports:
        stats = MaritimeDataService.fetch_port_stats(port.name)
        
        if stats:
            port.avg_wait_time = stats['wait_time']
            port.congestion_score = stats['congestion']
            port.save()

            # Trigger Notification if congestion is high (> 0.8)
            if port.congestion_score > 0.8:
                Notification.objects.create(
                    type='CONGESTION',
                    message=f"High Congestion Alert: {port.name} is experiencing delays of {port.avg_wait_time}h.",
                    user=User.objects.filter(is_staff=True).first() # Notify admin/analyst
                )

@shared_task
def check_safety_alerts():
    # Example: Check major shipping lanes for NOAA storm/safety alerts
    alerts = MaritimeDataService.fetch_noaa_alerts("1.264", "103.840") # Singapore example
    for alert in alerts:
        Notification.objects.get_or_create(
            type='WEATHER',
            message=alert['properties']['headline']
        )