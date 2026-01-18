from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import VesselViewSet, SubscriptionViewSet

router = DefaultRouter()
router.register(r'vessels', VesselViewSet, basename='vessel')
router.register(r'subscriptions', SubscriptionViewSet, basename='subscription')

urlpatterns = [
    path('', include(router.urls)),
]
