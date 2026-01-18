from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Q
from .models import Vessel, VesselSubscription
from .serializers import (
    VesselSerializer, VesselDetailSerializer, 
    VesselSubscriptionSerializer, SubscriptionListSerializer
)


class VesselViewSet(viewsets.ModelViewSet):
    """ViewSet for Vessel operations"""
    queryset = Vessel.objects.all()
    serializer_class = VesselSerializer
    lookup_field = 'imo_number'
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return VesselDetailSerializer
        return VesselSerializer
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        """Search vessels by name, flag, or type"""
        query = request.query_params.get('q', '')
        vessel_type = request.query_params.get('type', '')
        flag = request.query_params.get('flag', '')
        
        queryset = Vessel.objects.all()
        
        if query:
            queryset = queryset.filter(
                Q(vessel_name__icontains=query) | 
                Q(imo_number__icontains=query)
            )
        
        if vessel_type:
            queryset = queryset.filter(vessel_type=vessel_type)
        
        if flag:
            queryset = queryset.filter(flag_country__icontains=flag)
        
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def filter_by_cargo(self, request):
        """Filter vessels by cargo type (vessel type)"""
        cargo_type = request.query_params.get('cargo', '')
        
        if not cargo_type:
            return Response(
                {'error': 'cargo parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        queryset = Vessel.objects.filter(vessel_type=cargo_type)
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


class SubscriptionViewSet(viewsets.ModelViewSet):
    """ViewSet for Vessel Subscription operations"""
    serializer_class = VesselSubscriptionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return VesselSubscription.objects.filter(user=self.request.user)
    
    def create(self, request, *args, **kwargs):
        """Create a new subscription"""
        vessel_imo = request.data.get('vessel_imo')
        
        if not vessel_imo:
            return Response(
                {'error': 'vessel_imo is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            vessel = Vessel.objects.get(imo_number=vessel_imo)
        except Vessel.DoesNotExist:
            return Response(
                {'error': 'Vessel not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Check if already subscribed
        subscription, created = VesselSubscription.objects.get_or_create(
            user=request.user,
            vessel=vessel
        )
        
        if not created:
            return Response(
                {'error': 'Already subscribed to this vessel'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = self.get_serializer(subscription)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['get'])
    def my_subscriptions(self, request):
        """Get all subscriptions for the current user"""
        subscriptions = self.get_queryset()
        serializer = SubscriptionListSerializer(subscriptions, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def unsubscribe(self, request):
        """Unsubscribe from a vessel"""
        vessel_imo = request.data.get('vessel_imo')
        
        if not vessel_imo:
            return Response(
                {'error': 'vessel_imo is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            subscription = VesselSubscription.objects.get(
                user=request.user,
                vessel__imo_number=vessel_imo
            )
            subscription.delete()
            return Response(
                {'success': 'Unsubscribed successfully'},
                status=status.HTTP_200_OK
            )
        except VesselSubscription.DoesNotExist:
            return Response(
                {'error': 'Subscription not found'},
                status=status.HTTP_404_NOT_FOUND
            )
