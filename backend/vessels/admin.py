from django.contrib import admin
from .models import Vessel, VesselSubscription


@admin.register(Vessel)
class VesselAdmin(admin.ModelAdmin):
    list_display = ['vessel_name', 'imo_number', 'vessel_type', 'flag_country', 'last_updated']
    search_fields = ['vessel_name', 'imo_number', 'flag_country']
    list_filter = ['vessel_type', 'flag_country', 'created_at']
    readonly_fields = ['imo_number', 'created_at', 'updated_at', 'last_updated']


@admin.register(VesselSubscription)
class VesselSubscriptionAdmin(admin.ModelAdmin):
    list_display = ['user', 'vessel', 'subscribed_at']
    search_fields = ['user__username', 'vessel__vessel_name']
    list_filter = ['subscribed_at']
    readonly_fields = ['subscribed_at']
