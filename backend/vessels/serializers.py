from rest_framework import serializers
from .models import Vessel, VesselSubscription


class VesselSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vessel
        fields = [
            'imo_number', 'vessel_name', 'vessel_type', 'flag_country',
            'gross_tonnage', 'length', 'width', 'latitude', 'longitude',
            'speed', 'course', 'destination', 'last_updated', 'created_at'
        ]
        read_only_fields = ['imo_number', 'last_updated', 'created_at']


class VesselDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vessel
        fields = '__all__'
        read_only_fields = ['imo_number', 'created_at', 'updated_at', 'last_updated']


class VesselSubscriptionSerializer(serializers.ModelSerializer):
    vessel = VesselSerializer(read_only=True)
    vessel_imo = serializers.CharField(write_only=True)
    
    class Meta:
        model = VesselSubscription
        fields = ['id', 'vessel', 'vessel_imo', 'subscribed_at']
        read_only_fields = ['id', 'subscribed_at']


class SubscriptionListSerializer(serializers.ModelSerializer):
    vessel_name = serializers.CharField(source='vessel.vessel_name', read_only=True)
    vessel_type = serializers.CharField(source='vessel.vessel_type', read_only=True)
    
    class Meta:
        model = VesselSubscription
        fields = ['id', 'vessel_name', 'vessel_type', 'subscribed_at']
