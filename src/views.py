from rest_framework import viewsets
from .models import Port, Notification
from .serializers import PortSerializer, NotificationSerializer

class PortDashboardViewSet(viewsets.ReadOnlyModelViewSet):
    """API for the React Port Congestion Dashboard."""
    queryset = Port.objects.all().order_by('-congestion_score')
    serializer_class = PortSerializer

class AlertsViewSet(viewsets.ModelViewSet):
    """API for Safety Overlays and User Notifications."""
    serializer_class = NotificationSerializer
    
    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user).order_by('-timestamp')