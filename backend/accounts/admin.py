from django.contrib import admin
from .models import Profile

try:
    from .models import Vessel, Port, Voyage, Event, Notification
except Exception:
    Vessel = Port = Voyage = Event = Notification = None


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'role', 'created_at']
    list_filter = ['role']
    search_fields = ['user__username']


if Vessel is not None:
    class VesselAdmin(admin.ModelAdmin):
        list_display = ['name', 'imo_number', 'vessel_type', 'flag']
        list_filter = ['vessel_type']
        search_fields = ['name', 'imo_number']

    admin.site.register(Vessel, VesselAdmin)


if Port is not None:
    class PortAdmin(admin.ModelAdmin):
        list_display = ['name', 'country', 'latitude', 'longitude']
        list_filter = ['country']
        search_fields = ['name', 'country']

    admin.site.register(Port, PortAdmin)


if Voyage is not None:
    class VoyageAdmin(admin.ModelAdmin):
        list_display = ['vessel', 'origin_port', 'destination_port', 'status']
        list_filter = ['status']
        search_fields = ['vessel__name']

    admin.site.register(Voyage, VoyageAdmin)


if Event is not None:
    class EventAdmin(admin.ModelAdmin):
        list_display = ['event_type', 'title', 'severity', 'occurred_at']
        list_filter = ['event_type', 'severity']
        search_fields = ['title']

    admin.site.register(Event, EventAdmin)


if Notification is not None:
    class NotificationAdmin(admin.ModelAdmin):
        list_display = ['user', 'title', 'is_read', 'created_at']
        list_filter = ['is_read']
        search_fields = ['user__username', 'title']

    admin.site.register(Notification, NotificationAdmin)
